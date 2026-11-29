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
// Version B225 (A51 rev 3 — ROUND RESULT: GREEN): review of A51 rev 2 found no moderate/critical issues. The
//   #parametersContainer scoping was verified safe (the home dashboard's .parameter-card is a block element, so the
//   flex rules are inert on it). One minor edge-case hardened: on <=360px phones the four rating boxes now flex to
//   share the row (equal widths, still symmetric) instead of a fixed 46px, so the single line can never overflow
//   into a horizontal scroll on the narrowest devices. ?v bumped B224->B225 in lockstep.
// Version B224 (A51 rev 2 — ROUND RESULT: ORANGE): self-review of A51 found moderate (non-critical) defects in the
//   A51 diary CSS; fixed here. (1) The symmetry rules are now scoped to #parametersContainer so they cannot touch
//   the home dashboard's own .parameter-name/.parameter-value card. (2) .parameter-name is now flex: 0 1 auto;
//   min-width: 0 (was 0 0 auto), so a longer label (Hebrew/Russian) can shrink and wrap instead of overflowing the
//   row on a narrow phone. endEmojis unchanged from A51. ?v bumped B223->B224 in lockstep.
// Version B223 (A51): Diary rating-row symmetry (design-review fix), additive + presentation-only.
//   (1) endEmojis: swapped the two anchors that fail to render on many phones (energy 🪫, belonging 🫂) and the
//       abstract sleep anchor (✨) for universally-supported faces, so every row reads low→high; mood/physical/
//       anxiety unchanged. (2) New CSS at the end of the parameterStyles block (grep "A51: Diary rating-row
//       symmetry"): reserves equal fixed-width slots for both endpoint anchors so boxes 1-4 line up across every
//       row even when a glyph is missing; keeps the four boxes on one line; steadies the label/info/privacy/lock
//       cluster; and gives questions scroll-margin so the guided check-in isn't hidden by the sticky header.
//   No markup or diary logic changed. ?v bumped B222->B223 in lockstep.
// Version B222 (A32): no content change; ?v bumped B221->B222 in lockstep.
// Version B221 (A31): no content change; ?v bumped B220->B221 in lockstep.
// Version B220 (Rnd 6): no content change; ?v bumped B219->B220 in lockstep.
// Version B219 (F21 rev 5): no content change; ?v bumped B218->B219 in lockstep.
// Version B218 (F21 rev 4): no content change; ?v bumped B217->B218 in lockstep. (The TSF21Diary draft hooks stay;
//   the draft feature itself is parked in parameters.html.)
// Version B217 (F21 rev 3): ROUND RESULT: ORANGE (moderately problematic issues found in review of F21 rev 2; fixed here; none critical). Two guarded hook lines for the diary-draft block:
//   TSF21Diary.loaded(todayStr) after the start-up load of today, and onSaved(dateStr, notes) now passes the notes.
// Version B216 (F21 rev 2): ROUND RESULT: YELLOW (a small set of moderate issues found in review of F21; fixed here; none critical). The start-up load of today, when the member has already
//   tapped another day, still skips today's ratings/notes but now loads privacy unless that day loaded its own.
// Version B215 (F21): dormant-bug fixes, each marked "F21" in place (grep F21):
//   * loadParameters + the start-up load of today: a late reply for a day the member already left could fill
//     the form, and Save then wrote it onto the newly selected day (slow connections).
//   * Changing month moved the SAVE date to the 1st while the form still showed the old day's ratings; month
//     buttons now select a real date (today in the current month) through selectDate().
//   * Opening an EMPTY day gave it a green "saved" dot (server answers empty days with zeros), and Save then
//     accepted an all-zero entry. Only real data is marked; Save needs at least one 1-4 rating.
//   * Today's dot vanished east of UTC (new Date('YYYY-MM-DD') is UTC midnight).
//   * Save errors from the server ({error: ...}, e.g. notes over 2000) showed "Unknown error"; notes box now has
//     maxlength="2000". A dropped connection gets a clear localized message (text in parameters.html F21 block).
//   * Following check asks for 100 entries (server default page is 50).
//   Two guarded hook lines call window.TSF21Diary (parameters.html #ts-f21-diary).
// MAINTAINER MAP (this file is loaded by parameters.html AND index.html; index.html declares some functions with
//   the same names later, which then win ON INDEX ONLY):
//   state: currentDate / selectedRatings / datesWithData (top) -> PARAMETER_CATEGORIES (the 6 questions, 1-4 scale,
//   anxiety reversed + anxietyToDisplay/anxietyToStorage) -> initializeParameters() builds the whole diary UI ->
//   calendar: updateCalendar / checkMonthData / selectDate / previousMonth / nextMonth -> saveParameters() POST
//   /api/parameters -> loadParameters() GET /api/parameters?date= -> invite CTA -> AI reflection -> triggers ->
//   TSDiaryReminder module (bottom). Dates are LOCAL "YYYY-MM-DD" strings from formatDate(); never use
//   toISOString() for a calendar date (it is UTC).
// Version B214 (F18 rev 2): no content change; ?v bumped B213->B214 in lockstep.
// Version B213 (F18): no content change; ?v bumped B212->B213 in lockstep.
// Version B205 (F6): no content change; ?v bumped B204->B205 in lockstep.
// Version B204 (A94) audit 1 (pre-existing): two buttons put a username into a quoted JS
//   string without JS escaping, so names with an apostrophe (allowed since A26) broke them:
//   confirmFollowWithParameters(...) and copyInviteLink(...) (encodeURIComponent keeps ').
//   Both now go through _psJsArg (\u0027-style escapes, same form as uJsName elsewhere).
// Version B204 (A94): otherwise no content change; ?v bumped B203->B204 in lockstep. Checked against the
//   new strict CSP: every inline handler this file builds is picked up by app.py's handler
//   bridge (no eval, string timers or javascript: links here).
// Version B201 (A92 audit round 1): no content change; ?v bumped B200->B201 in lockstep.
// Version B200 (A92): (referenced as ?v=B200). Copy/presentation only. (1) Diary-save
//   confirmations rewritten from hype ("Amazing work! ... superpower 🦸") to calm, warm lines in
//   en/he/ar/ru; one 🌿 instead of two spinning stars. (2) "Reflection saved." without ✨.
//   (3) Privacy info lines use a colon instead of the long dash. No logic change.
// Version B199 (A91): No functional change. Cache-bust lockstep only — the HTML ?v refs to this
//   file were bumped B198->B199 in sync with index/parameters/circles/about this round.
// Version B196 (A51): (referenced as ?v=B196). Additive only. One targeted change: the
// TSDiaryReminder offer window in shouldOffer() was widened from EXACTLY the first check-in to
// the first few check-ins (<= 3) so a new user who missed the day-1 prompt still gets offered
// the daily reminder (Hebrew note H1 — a new user never received it). The reminder is already
// independent of all other notification settings, so no separation fix was needed. Cache-bust
// sync B195 -> B196.
//
// Version B175 (A26): (referenced as ?v=B175). Additive only. Adds the self-contained
// window.TSDiaryReminder module at the END of this file — after a user's FIRST check-in it
// offers, once, a 19:00 daily email diary reminder (with the "manage it in Settings" and
// "check your spam folder" notes the offer needs to be honest). One additive call was added in
// saveParameters() on save-success; index.html adds the matching call in quickCheckin(). No
// existing logic changed. Cache-bust sync B170 -> B175.
// Version B145 (A12 audit): (referenced as ?v=B145). Pre-existing-bug fix — loadParameters()
// now writes social_belonging_privacy into the session-cache state object (it was omitted here,
// though saveParameterState wrote it and restoreParameterState reads it, so it was silently lost
// on cache-restore). One additive line. No other logic changed.
// Version B140 (A12): (referenced as ?v=B140). Added ONE additive call in saveParameters()
// on save-success to offer the daily GIFT BOX (window.TSGiftBox, defined in parameters.html).
// No other logic changed. Cache-bust sync to B140.
// Version B135 (A8): (referenced as ?v=B135). A8 audit fix — guarded the top-level
// JSON.parse of 'savedParameterDates' so a corrupted value can't abort the whole script
// on load. No other logic changed.
// Version B110 - Cache-buster sync to B110; no functional changes in this file.
// Version B105 - Cache-buster sync to B105; no functional changes in this file.
// Version B30 - Cache-buster sync to B30; no functional changes in this file.
// Version B20 - FIX: Updated fallback alert strings from "concerning levels" to
//   "low levels" (alerts.mood_low, alerts.energy_low) to match C32 backend tone change.
// Version B7 - FIX: Privacy reset on quick-checkin from home page.
//   ROOT CAUSE: saveParameters() always sent privacy fields with
//   window.selectedPrivacy.mood || 'private'. If auto-load hadn't completed
//   (network delay, error, race), the initialization defaults ('private')
//   were sent, overwriting backend carry-forward values.
//   FIX: Added _privacyLoadedFromServer flag. saveParameters() only includes
//   privacy fields when the flag is true (set by auto-load or loadParameters).
//   T40 dropdown-change auto-apply remains as the primary privacy save path.
//   Cache version bumped to B7.
// Version C31 - Cache-buster sync to C31; no functional changes in this file
// Version C30 - Cache-buster sync to C30; no functional changes in this file
// Version C25 - Cache-buster sync to C25; no functional changes in this file
// Version C20 - Cache-buster sync to C20; no functional changes in this file
// Version C15 - Added social_belonging parameter to PARAMETER_CATEGORIES and all parameter lists.
//   Privacy carry-forward for quick-checkin is now backend-side (appC15.py).
// Version C13 - Cache-buster sync to C13; no functional changes in this file
// Version C9 - Cache-buster sync to C9; no functional changes in this file
// Version C7 - Cache-buster sync to C7; no functional changes in this file
// Version G15 - Cache-buster sync; no functional changes in this file from G13
// Version G13 - Fixes from G11 audit:
//   - loadPostSaveAI: config cached in sessionStorage (avoids fetch on every V3 save)
//   - Session cache invalidated when user toggles feedback off
// Version G11 - Fixes from G9 audit:
//   - loadCheckinFeedback: DOM setup moved after successful fetch (avoids phantom element changes)
//   - Button text updates on repeated calls (handles language change mid-session)
//   - Auto-dismiss extended from 15s to 20s for multilingual readability
// Version G9 - V4 AI REALIGNMENT (per V4H.txt):
//   - Diary reflection prompt now gated by server config (ENABLE_AI_DIARY_REFLECTION)
//   - loadAIReflectionPrompt() replaced by loadPostSaveAI() dispatcher
//   - Added loadCheckinFeedback() for V4 ML-based immediate feedback (curated messages)
//   - Feedback auto-dismisses after 15s, user can dismiss or turn off permanently
//   - New i18n keys: ai.feedback_title, ai.feedback_dismiss, ai.feedback_turn_off (EN/HE/AR/RU)
// Version I7 - Cache-buster version sync; no functional changes in this file
// Version I2 - FIX: Hardcoded 'Anxiety' in applyPrivacyToAllDays paramLabels now uses Calmness in calm mode
// Version I2 - FIX: Added missing tooltip.calm translations for Hebrew, Arabic, Russian
// Version I2 - CLEANUP: Removed duplicate comment line
// Version Lang - Replaced hardcoded English strings with i18n translation keys
// V2 Version 1902 - V2 compatibility: findPeopleToFollow → Connections/Recommended tab
// P305 Version 1901 - EMOJI FIX: Prevent emojis from disappearing after save
// P305 Version 1900 - Navigation restructure and visual design changes (frontend-only)
// No backend changes - all changes are in index.html
// P305: Feed becomes Home page, new Progress tab, new color palette, dark mode support
//
// P305 v1901 EMOJI FIX:
// - ROOT CAUSE: showInviteCTA() called window.i18n.applyLanguage() globally
// - This triggered translation updates that cleared emoji spans
// - FIX: Only apply translations to the CTA element, not entire page
// - FIX: Added restoreParameterEmojis() as safeguard after translation updates
// PJ816 Version 1800 - CRITICAL FIX: Trigger emails now sent without watcher login
// ROOT CAUSE: check_parameter_triggers() required login and only ran on polling
// FIX: Added background trigger scheduler that runs every 5 minutes
// Emails are sent automatically when trigger conditions are met
// PJ815 Version 1705 - CRITICAL FIX: Reverted broken v1704 trigger deduplication
// ROOT CAUSE: v1704 merged triggers upfront, but triggers use OLD schema (parameter_name)
// Merging with bool(None)=False caused all alert flags to be False
// FIX: Process each trigger row individually, deduplicate RESULTS not inputs
// PJ813 Version 1703 - Fixed: Each date range creates separate alert, all patterns found
// PJ812 Version 1706 - Fixed language selector resetting by blocking non-user-initiated changes
// PJ812 Version 1702 - Trigger emails work without login, fixed double messages, more alerts visible
// PJ812 Version 1701 - Fixed trigger check to verify login first, improved date formatting
// PJ811 Version 1700 - Fixed trigger alerts vanishing, alerts now persist in database
// PJ810 Version 1600 - Fixed double message sending, configurable trigger alert display
// PJ809 Version 1500 - Backend fix for duplicate detection window (no JS changes needed)
// PJ808 Version 1400 - Backend fix for cooldown blocking (no JS changes needed)
// PJ807 FIX APPLIED: Fixed JavaScript errors in displayParameterAlerts
// PJ806 FIX APPLIED: Fixed duplicate email spam from trigger alerts
// PJ706 FIX APPLIED: Default privacy changed from 'public' to 'private' for new accounts
// Social Parameters Save/Load System with i18n support and numeric ratings
// COMPLETE FIXED VERSION - Includes language selector and all fixes
//
// PJ815 Changes (version 1705):
// - CRITICAL FIX: Reverted broken v1704 trigger deduplication approach
// - ROOT CAUSE: v1704 merged triggers by watched_id but triggers use OLD schema (parameter_name)
// - When merging with bool(t.mood_alert) where t.mood_alert=None, got False - lost all flags
// - FIX: Process each trigger row individually, use patterns_seen SET to deduplicate RESULTS
// - BACKEND: Each trigger checked for its actual schema (old vs new) and processed accordingly
// - BACKEND: Added [PJ815 DEBUG] and [PJ815 PATTERN] logging for diagnostics
//
// PJ813 Changes (version 1703):
// - FIX: checkParameterAlerts now checks if user is logged in before making API call
// - This prevents 401 errors when the function fires before login completes
// - Frontend now calls checkParameterAlerts() 3 seconds after successful login
// - Better error handling for non-authenticated responses
//
// PJ812 Changes (version 1702):
// - BACKEND: process_parameter_triggers now sends emails even when watcher not logged in
// - BACKEND: Added privacy checks to process_parameter_triggers (matching check_triggers)
// - BACKEND: Increased alerts limit from 50 to 100 for full month display
// - FRONTEND: Fixed double message sending with improved debouncing
// - FRONTEND: Increased alerts-list height to 600px for better visibility
//
// PJ811 Changes (version 1700):
// - CRITICAL FIX: Trigger alerts no longer vanish on page refresh
// - Backend now creates persistent database alerts with proper duplicate detection
// - Frontend no longer adds ephemeral DOM alerts that disappear
// - Alerts are now loaded from /api/alerts like other notifications
// - checkParameterAlerts still polls for patterns but alerts persist in DB
// - TRIGGER_ALERT_DISPLAY_MODE now controls ADDITIONAL visual feedback only
// - Emails are sent when alerts are created (if email_on_alert enabled)
//
// PJ810 Changes (version 1600):
// - Fixed double message sending when pressing Enter
// - Added TRIGGER_ALERT_DISPLAY_MODE configuration:
//   'overlay' = Yellow floating alerts (original behavior)
//   'standard' = Alerts in the Alerts section like other notifications
// - Default is 'standard' to match other alert types
//
// PJ809 Changes (version 1500):
// - Backend only: Reduced duplicate detection from 1 day to 4 hours
// - Backend only: Added enhanced logging for save_parameters
// - No frontend changes needed
//
// PJ808 Changes:
// - Backend only: Removed 24-hour cooldown that was blocking all alerts
// - No frontend changes needed
//
// PJ807 Changes:
// - Fixed TypeError in displayParameterAlerts when alert.level is undefined
// - Now handles both new schema (with level/dates/values) and old schema (without) gracefully
// - Added null checks for all alert fields to prevent crashes
//
// PJ806 Changes:
// - Reduced checkParameterAlerts polling from 60 seconds to 5 minutes
// - The /api/parameters/check-triggers endpoint is now READ-ONLY
// - Alerts are created ONLY when parameters are saved (not when polling)

// ============================================================================
// PJ812 CONFIGURATION: How to display trigger alerts from polling
// ============================================================================
// Options:
//   'overlay'  - Yellow floating alerts on right side (additional visual feedback)
//   'standard' - Silent mode - alerts are in Alerts section via /api/alerts (default)
//   'disabled' - Don't show any polling feedback (alerts still in DB)
// 
// NOTE: Alerts are NOW ALWAYS created in the database when patterns are found.
//       This setting only controls ADDITIONAL visual feedback from polling.
//       Real alerts always appear in the Alerts section via loadAlerts().
// ============================================================================
const TRIGGER_ALERT_DISPLAY_MODE = 'standard';  // Change to 'overlay' for yellow popups

// ============================================================
// MVP-FIX: Notification Polyfill - ensures showNotification always works
// ============================================================
(function() {
    if (typeof window.showNotification !== 'function') {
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
        
        console.log('[parameters-social.js] Notification polyfill installed');
    }
})();

// Translation function helper
const pt = (key) => window.i18n ? window.i18n.translate(key) : key;

// State management
let currentDate = new Date();
let selectedRatings = {};
// A8 audit fix: this top-level JSON.parse was the only unguarded one in the file. A
// corrupted 'savedParameterDates' value (truncated/partial write, quota eviction, cross-tab
// race, manual tampering) would throw here during script init and abort the ENTIRE
// parameters-social.js load — breaking the whole diary page, not just the calendar dots.
let datesWithData;
try {
    datesWithData = new Set(JSON.parse(localStorage.getItem('savedParameterDates') || '[]'));
} catch (e) {
    console.warn('[A8] savedParameterDates was corrupted; resetting.', e);
    datesWithData = new Set();
    try { localStorage.removeItem('savedParameterDates'); } catch (_) {}
}
window.selectedPrivacy = {};
window._privacyLoadedFromServer = false;  // B7: flag to prevent privacy reset on save
let savedParameterState = {};

// Add function to save parameter state
function saveParameterState(date) {
    const state = {};

    // Save all parameter values AND privacy settings
    ['mood', 'energy', 'sleep_quality', 'physical_activity', 'anxiety', 'social_belonging'].forEach(param => {
        // Find selected rating button
        const selected = document.querySelector(`.rating-button.selected[data-category="${param}"]`);
        if (selected) {
            state[param] = selected.dataset.value;
        }

        // Save privacy settings
        const privacySelect = document.querySelector(`select[data-category="${param}"]`);
        if (privacySelect) {
            state[`${param}_privacy`] = privacySelect.value;
            // Also update global privacy object
            window.selectedPrivacy[param] = privacySelect.value;
        }
    });

    // Save notes + notes_privacy
    const notesField = document.querySelector('textarea');
    if (notesField) {
        state.notes = notesField.value;
    }
    const notesPrivacySel = document.getElementById('notesPrivacySelect');
    if (notesPrivacySel) {
        state.notes_privacy = notesPrivacySel.value;
        window.selectedPrivacy.notes = notesPrivacySel.value;
    }

    // Store in session storage for persistence
    sessionStorage.setItem(`parameters_${date}`, JSON.stringify(state));
    savedParameterState[date] = state;
}

// Add function to restore state
function restoreParameterState(state) {
    ['mood', 'energy', 'sleep_quality', 'physical_activity', 'anxiety', 'social_belonging'].forEach(param => {
        if (state[param]) {
            const button = document.querySelector(`.rating-button[data-category="${param}"][data-value="${state[param]}"]`);
            if (button) {
                document.querySelectorAll(`.rating-button[data-category="${param}"]`).forEach(b => {
                    b.classList.remove('selected');
                });
                button.classList.add('selected');
                // Update selectedRatings
                selectedRatings[param] = parseInt(state[param]);
            }
        }

        // Restore privacy settings
        if (state[`${param}_privacy`]) {
            const select = document.querySelector(`select[data-category="${param}"]`);
            if (select) {
                select.value = state[`${param}_privacy`];
                window.selectedPrivacy[param] = state[`${param}_privacy`];
            }
        }
    });

    if (state.notes) {
        const notesField = document.querySelector('textarea');
        if (notesField) {
            notesField.value = state.notes;
        }
    }
    // NP1: Restore notes_privacy
    if (state.notes_privacy) {
        const sel = document.getElementById('notesPrivacySelect');
        if (sel) sel.value = state.notes_privacy;
        window.selectedPrivacy.notes = state.notes_privacy;
    }
}

// T40: Dropdown change now applies privacy to ALL past, current and future days
function updatePrivacy(categoryId, privacyLevel) {
    if (!window.selectedPrivacy) {
        window.selectedPrivacy = {};
    }
    window.selectedPrivacy[categoryId] = privacyLevel;
    console.log('Privacy updated (applying to all days):', categoryId, privacyLevel);
    // T40: Automatically apply to all days when dropdown changes
    applyPrivacyToAllDaysAuto(categoryId, privacyLevel);
}

// T40: Apply privacy to all days automatically (no confirmation prompt)
async function applyPrivacyToAllDaysAuto(categoryId, privacyLevel) {
    try {
        const response = await fetch('/api/parameters/set-default-privacy', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ parameter: categoryId, privacy: privacyLevel })
        });
        const result = await response.json();
        if (result.success) {
            const privacyLabels = { 'private': 'Private', 'class_a': 'Family', 'class_b': 'Close Friends', 'public': 'General' };
            const label = privacyLabels[privacyLevel] || privacyLevel;
            const msg = pt('parameters.apply_all_days_success') || `Visibility updated for all diary entries`;
            if (typeof showNotification === 'function') showNotification(msg, 'success');
            else if (typeof window.showMessage === 'function') window.showMessage(msg, 'success');
            console.log('[T40] Privacy applied to all days:', categoryId, '=', label, '- rows updated:', result.rows_updated);
        } else {
            console.error('[T40] Failed to apply privacy to all days:', result);
        }
    } catch (err) {
        console.error('[T40] applyPrivacyToAllDaysAuto error:', err);
    }
}

// T40: Apply privacy only for today (renamed from old "Apply to all days" - kept for future use)
// This sets privacy only for the currently selected day's entry
async function applyPrivacyOnlyToday(categoryId) {
    const privacy = (window.selectedPrivacy && window.selectedPrivacy[categoryId]) || 'private';
    console.log('[T40] Applying privacy only for today:', categoryId, privacy);
    // The current day's privacy is already stored in selectedPrivacy and will be saved with saveParameters()
    const msg = pt('parameters.apply_only_today') || 'Privacy set for today only';
    if (typeof showNotification === 'function') showNotification(msg, 'info');
}
window.applyPrivacyOnlyToday = applyPrivacyOnlyToday;

// T30: Apply the currently-selected privacy level for a parameter to ALL past & future diary entries
async function applyPrivacyToAllDays(categoryId) {
    const privacy = (window.selectedPrivacy && window.selectedPrivacy[categoryId]) || 'private';
    const privacyLabels = { 'private': 'Private', 'class_a': 'Family', 'class_b': 'Close Friends', 'public': 'General' };
    const label = privacyLabels[privacy] || privacy;
    const paramLabels = { 'mood': 'Mood', 'energy': 'Energy', 'sleep_quality': 'Sleep Quality', 'physical_activity': 'Physical Activity', 'anxiety': (window.ANXIETY_DISPLAY_MODE === 'calm' ? 'Calmness' : 'Anxiety'), 'social_belonging': 'Belonging', 'notes': 'Notes' };
    const paramLabel = paramLabels[categoryId] || categoryId;

    const confirmMsg = pt('parameters.confirm_apply_all_days') ||
        `Set "${paramLabel}" visibility to "${label}" for all past and future diary entries?`;
    if (!confirm(confirmMsg)) return;

    try {
        const response = await fetch('/api/parameters/set-default-privacy', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ parameter: categoryId, privacy: privacy })
        });
        const result = await response.json();
        if (result.success) {
            const msg = pt('parameters.apply_all_days_success') || `Visibility updated for all diary entries (${result.rows_updated} entries)`;
            if (typeof showNotification === 'function') showNotification(msg, 'success');
            else if (typeof window.showMessage === 'function') window.showMessage(msg, 'success');
            else alert(msg);
        } else {
            const errMsg = pt('parameters.apply_all_days_error') || 'Failed to update visibility';
            if (typeof showNotification === 'function') showNotification(errMsg, 'error');
            else alert(errMsg);
        }
    } catch (err) {
        console.error('[T30] applyPrivacyToAllDays error:', err);
        const errMsg = pt('parameters.apply_all_days_error') || 'Failed to update visibility';
        if (typeof showNotification === 'function') showNotification(errMsg, 'error');
        else alert(errMsg);
    }
}
window.applyPrivacyToAllDays = applyPrivacyToAllDays;

// Load most recent privacy settings from any previous entry
// This ensures privacy preferences persist even when starting a new day
async function loadMostRecentPrivacySettings() {
    try {
        // Fetch the list of dates with saved parameters
        const datesResponse = await fetch('/api/parameters/dates');
        if (!datesResponse.ok) return;
        
        const datesResult = await datesResponse.json();
        if (!datesResult.success || !datesResult.dates || datesResult.dates.length === 0) {
            console.log('No previous entries found for privacy settings');
            return;
        }
        
        // Get the most recent date (dates are typically returned in chronological or reverse order)
        const sortedDates = datesResult.dates.sort((a, b) => new Date(b) - new Date(a));
        const mostRecentDate = sortedDates[0];
        
        console.log('Loading privacy settings from most recent entry:', mostRecentDate);
        
        // Fetch the most recent entry
        const recentResponse = await fetch(`/api/parameters?date=${mostRecentDate}`);
        if (!recentResponse.ok) return;
        
        const recentResult = await recentResponse.json();
        if (!recentResult.success || !recentResult.data) return;
        
        // Apply privacy settings from the most recent entry
        ['mood', 'energy', 'sleep_quality', 'physical_activity', 'anxiety', 'social_belonging'].forEach(param => {
            const privacyKey = `${param}_privacy`;
            const privacyValue = recentResult.data[privacyKey] || 'private';
            
            window.selectedPrivacy[param] = privacyValue;
            
            // Update the dropdown UI
            const selector = document.querySelector(`select[data-category="${param}"]`);
            if (selector) {
                selector.value = privacyValue;
            }
        });
        
        // NP1: Also load notes_privacy from most recent entry
        const recentNotesPrivacy = recentResult.data.notes_privacy || 'private';
        window.selectedPrivacy.notes = recentNotesPrivacy;
        const recentNotesSel = document.getElementById('notesPrivacySelect');
        if (recentNotesSel) recentNotesSel.value = recentNotesPrivacy;

        console.log('Privacy settings loaded from recent entry:', window.selectedPrivacy);
        window._privacyLoadedFromServer = true;  // B7
    } catch (error) {
        console.log('Could not load recent privacy settings:', error);
    }
}

// Tooltip functions
function showTooltip(categoryId, event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }

    // T9a: resolve tooltip key — use 'calm' when anxiety display mode is calm
    const resolvedId = (categoryId === 'anxiety' && window.ANXIETY_DISPLAY_MODE === 'calm') ? 'calm' : categoryId;
    const tooltipKey = `tooltip.${resolvedId}`;
    const tooltipText = pt(tooltipKey);

    // Get the category info for the title
    const category = PARAMETER_CATEGORIES.find(c => c.id === categoryId);
    const categoryName = pt(category?.nameKey || categoryId);
    const categoryEmoji = category?.emoji || '';

    // Create modal
    const modal = document.createElement('div');
    modal.className = 'tooltip-modal';
    modal.id = 'tooltipModal';
    modal.innerHTML = `
        <div class="tooltip-content">
            <button class="tooltip-close" onclick="closeTooltip()">×</button>
            <h3>${categoryEmoji} ${categoryName}</h3>
            <p>${tooltipText}</p>
        </div>
    `;

    document.body.appendChild(modal);

    // Close on background click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeTooltip();
        }
    });

    // Close on escape key
    document.addEventListener('keydown', handleTooltipEscape);
}

function closeTooltip() {
    const modal = document.getElementById('tooltipModal');
    if (modal) {
        modal.remove();
    }
    document.removeEventListener('keydown', handleTooltipEscape);
}

function handleTooltipEscape(e) {
    if (e.key === 'Escape') {
        closeTooltip();
    }
}

// Export tooltip functions
window.showTooltip = showTooltip;
window.closeTooltip = closeTooltip;

// T800q: Privacy info modal - explains all 4 privacy levels
function showPrivacyInfoModal(event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }

    // Remove existing modal if present
    const existing = document.getElementById('privacyInfoModal');
    if (existing) existing.remove();

    const title = pt('privacy.info_title') || 'Circle Privacy Levels';
    const privInfo = pt('privacy.info_private') || 'Private: Only you can see this. No one else has access.';
    const famInfo = pt('privacy.info_family') || 'Family: Only users you have placed in your Family circle can see this.';
    const cfInfo = pt('privacy.info_close_friends') || 'Close Friends: Only users you have placed in your Close Friends circle can see this.';
    const genInfo = pt('privacy.info_general') || 'General: Users in any of your circles (General, Close Friends, or Family) can see this.';

    const modal = document.createElement('div');
    modal.className = 'tooltip-modal';
    modal.id = 'privacyInfoModal';
    modal.innerHTML = `
        <div class="tooltip-content" style="max-width: 400px;">
            <button class="tooltip-close" onclick="closePrivacyInfoModal()">×</button>
            <h3>🔒 ${title}</h3>
            <div style="text-align:start; line-height:1.8; margin-top:10px;">
                <p style="margin-bottom:8px;"><strong>🔒</strong> ${privInfo}</p>
                <p style="margin-bottom:8px;"><strong>👨‍👩‍👧‍👦</strong> ${famInfo}</p>
                <p style="margin-bottom:8px;"><strong>👥</strong> ${cfInfo}</p>
                <p style="margin-bottom:0;"><strong>🌐</strong> ${genInfo}</p>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    modal.addEventListener('click', function(e) {
        if (e.target === modal) closePrivacyInfoModal();
    });
    document.addEventListener('keydown', function handler(e) {
        if (e.key === 'Escape') {
            closePrivacyInfoModal();
            document.removeEventListener('keydown', handler);
        }
    });
}

function closePrivacyInfoModal() {
    const modal = document.getElementById('privacyInfoModal');
    if (modal) modal.remove();
}

window.showPrivacyInfoModal = showPrivacyInfoModal;
window.closePrivacyInfoModal = closePrivacyInfoModal;

// ESSENTIAL 5 PARAMETER CATEGORIES ONLY - ratings 1-4
const CIRCLE_EMOJIS = {
    'private': '🔒',
    'public': '🌍',
    'general': '🌍',
    'class_b': '👥',
    'close_friends': '👥',
    'class_a': '👨‍👩‍👧‍👦',
    'family': '👨‍👩‍👧‍👦'
};

// Diary entries use 1-4 scale (Fix #2 only affects the chart Y-axis, not entry values)

// =============================================================================
// T8: ANXIETY DISPLAY MODE — configurable anxiety/calm parameter display
// =============================================================================
// The database ALWAYS stores anxiety as 1=calm(best) to 4=overwhelming(worst).
// When ANXIETY_DISPLAY_MODE = "anxiety": displayed as-is (reversed scale, 1=best).
// When ANXIETY_DISPLAY_MODE = "calm": display value = 5 - stored, so 1=worst, 4=best
//   matching the other 4 parameters. Label changes to "Calm".
// The mode is fetched from /api/config/trigger-settings on page load.
// =============================================================================
window.ANXIETY_DISPLAY_MODE = 'anxiety';  // default; overridden by server config

// T8: Convert stored anxiety value (1-4) to display value based on mode
window.anxietyToDisplay = function(storedVal) {
    if (storedVal == null) return null;
    const v = parseInt(storedVal);
    if (isNaN(v)) return null;
    return window.ANXIETY_DISPLAY_MODE === 'calm' ? (5 - v) : v;
};

// T8: Convert display value back to storage value
window.anxietyToStorage = function(displayVal) {
    if (displayVal == null) return null;
    const v = parseInt(displayVal);
    if (isNaN(v)) return null;
    return window.ANXIETY_DISPLAY_MODE === 'calm' ? (5 - v) : v;
};

// T8: Fetch anxiety display mode from server config
// Called early on page load; patches DOM if mode is "calm"
window._fetchAnxietyDisplayMode = async function() {
    try {
        const resp = await fetch('/api/config/trigger-settings');
        if (resp.ok) {
            const cfg = await resp.json();
            if (cfg.anxiety_display_mode === 'calm') {
                window.ANXIETY_DISPLAY_MODE = 'calm';
                console.log('[T8] Anxiety display mode: calm');
                window._applyAnxietyDisplayMode();
            } else {
                console.log('[T8] Anxiety display mode: anxiety (default)');
            }
        }
    } catch (e) {
        console.warn('[T8] Could not fetch anxiety display mode, using default:', e);
    }
};

// T8: Patch the DOM when mode is "calm" — swaps labels and endpoint emojis
window._applyAnxietyDisplayMode = function() {
    if (window.ANXIETY_DISPLAY_MODE !== 'calm') return;

    // Update the PARAMETER_CATEGORIES object for any future renders
    const anxCat = PARAMETER_CATEGORIES.find(c => c.id === 'anxiety');
    if (anxCat) {
        anxCat.nameKey = 'parameters.calm';
        anxCat.descriptionKey = 'parameters.calm_desc';
        anxCat.emoji = '😌';
        anxCat.endEmojis = ['😔', '😊'];  // standard: low=bad, high=good
        anxCat.reversedScale = false;
    }

    // Patch existing DOM: diary page parameter label
    document.querySelectorAll('[data-i18n="parameters.anxiety"]').forEach(el => {
        el.setAttribute('data-i18n', 'parameters.calm');
        el.textContent = window.i18n ? window.i18n.translate('parameters.calm') : 'Calmness';
    });
    document.querySelectorAll('[data-i18n="parameters.anxiety_desc"]').forEach(el => {
        el.setAttribute('data-i18n', 'parameters.calm_desc');
        el.textContent = window.i18n ? window.i18n.translate('parameters.calm_desc') : 'Level of calmness experienced';
    });

    // Patch existing DOM: parameter emoji span
    const emojiSpan = document.querySelector('.parameter-emoji[data-category="anxiety"]');
    if (emojiSpan) emojiSpan.textContent = '😌';

    // Patch existing DOM: endpoint emojis on rating buttons
    const anxietyButtons = document.getElementById('anxiety-buttons');
    if (anxietyButtons) {
        const emojiBefore = anxietyButtons.querySelector('.emoji-before');
        const emojiAfter = anxietyButtons.querySelector('.emoji-after');
        if (emojiBefore) emojiBefore.textContent = '😔';
        if (emojiAfter) emojiAfter.textContent = '😊';
    }

    // Patch existing DOM: tooltip
    const tooltipBtn = document.querySelector('[data-tooltip-param="anxiety"]');
    if (tooltipBtn) {
        tooltipBtn.setAttribute('data-tooltip-param', 'calm');
    }

    // Patch home page summary label
    document.querySelectorAll('[data-i18n="params.anxiety"]').forEach(el => {
        el.setAttribute('data-i18n', 'params.calm');
        el.textContent = window.i18n ? window.i18n.translate('params.calm') : 'Calmness';
    });

    // If diary data is already loaded, re-transform the selected anxiety button
    // A21 (dormant-bug fix): use the in-scope module variable `selectedRatings`. This guard
    // previously read `window.selectedRatings`, which is never assigned, so in calm mode the
    // already-loaded anxiety button was never re-mapped to its calm display value when the
    // trigger-settings config resolved after the auto-load (config race → wrong button shown).
    if (selectedRatings && selectedRatings.anxiety) {
        const displayVal = window.anxietyToDisplay(selectedRatings.anxiety);
        if (displayVal !== selectedRatings.anxiety) {
            // The stored value was loaded raw; re-select with the display value
            selectedRatings.anxiety = displayVal;
            selectRating('anxiety', displayVal);
        }
    }

    console.log('[T8] Applied calm display mode to DOM');
};

// T8: Kick off the config fetch (runs async, patches DOM when ready)
window._fetchAnxietyDisplayMode();
// =============================================================================

const PARAMETER_CATEGORIES = [
    {
        id: 'mood',
        emoji: '😊',
        nameKey: 'parameters.mood',
        descriptionKey: 'parameters.mood_desc',
        min: 1,
        max: 4,
        endEmojis: ['😢', '😁']  // EM1: low=sad, high=great
    },
    {
        id: 'energy',
        emoji: '⚡',
        nameKey: 'parameters.energy',
        descriptionKey: 'parameters.energy_desc',
        min: 1,
        max: 4,
        endEmojis: ['😫', '⚡']  // A51: was 🪫 (low-battery glyph, missing on many devices → looked like "no left anchor"); 😫 renders everywhere; low=drained, high=energized
    },
    {
        id: 'sleep_quality',
        emoji: '😴',
        nameKey: 'parameters.sleep_quality',
        descriptionKey: 'parameters.sleep_quality_desc',
        min: 1,
        max: 4,
        endEmojis: ['😣', '😌']  // A51: ✨ (abstract) → 😌 for a clear low→high face pair; low=restless, high=rested
    },
    {
        id: 'physical_activity',
        emoji: '🏃',
        nameKey: 'parameters.physical_activity',
        descriptionKey: 'parameters.physical_activity_desc',
        min: 1,
        max: 4,
        endEmojis: ['🛋️', '💪']  // EM1: low=sedentary, high=very active
    },
    {
        id: 'anxiety',
        emoji: '😰',
        nameKey: 'parameters.anxiety',
        descriptionKey: 'parameters.anxiety_desc',
        min: 1,
        max: 4,
        endEmojis: ['😊', '😔'],  // EM1: REVERSED — low(1)=calm/best, high(4)=overwhelming/worst — matches home page anxietyEmojis
        reversedScale: true
    },
    {
        id: 'social_belonging',
        emoji: '🤝',
        nameKey: 'parameters.social_belonging',
        descriptionKey: 'parameters.social_belonging_desc',
        min: 1,
        max: 4,
        endEmojis: ['😞', '🤗']  // A51: was 🫂 (people-hugging glyph, missing on many devices → looked like "no right anchor"); 🤗 renders everywhere; low=disconnected, high=connected
    }
];

// P305 v1901 EMOJI FIX: Function to restore parameter emojis after any translation update
function restoreParameterEmojis() {
    console.log('[EMOJI FIX] Restoring parameter emojis...');
    PARAMETER_CATEGORIES.forEach(category => {
        // Find emoji span by data-category attribute
        const emojiSpan = document.querySelector(`.parameter-item .parameter-emoji[data-category="${category.id}"]`);
        if (emojiSpan && emojiSpan.textContent !== category.emoji) {
            console.log(`[EMOJI FIX] Restoring emoji for ${category.id}: ${category.emoji}`);
            emojiSpan.textContent = category.emoji;
        }
        
        // Fallback: check by position if data-category not set
        const parameterItems = document.querySelectorAll('.parameter-item');
        parameterItems.forEach((item, index) => {
            if (index < PARAMETER_CATEGORIES.length) {
                const emojiSpanInItem = item.querySelector('.parameter-emoji');
                if (emojiSpanInItem && !emojiSpanInItem.textContent.trim()) {
                    console.log(`[EMOJI FIX] Restoring missing emoji at index ${index}: ${PARAMETER_CATEGORIES[index].emoji}`);
                    emojiSpanInItem.textContent = PARAMETER_CATEGORIES[index].emoji;
                }
            }
        });
    });
}

// Export restoreParameterEmojis globally
window.restoreParameterEmojis = restoreParameterEmojis;

// Add translations for parameters
const addParameterTranslations = () => {
    if (window.i18n && window.i18n.translations) {
        // English translations
        if (!window.i18n.translations.en['parameters.mood']) {
            Object.assign(window.i18n.translations.en, {
                'parameters.title': 'Diary',
                'parameters.select_date': 'Select Date',
                'parameters.mood': 'Mood',
                'parameters.mood_desc': 'Overall emotional state',
                'parameters.energy': 'Energy',
                'parameters.energy_desc': 'Physical and mental energy levels',
                'parameters.sleep_quality': 'Sleep Quality',
                'parameters.sleep_quality_desc': 'Quality of sleep',
                'parameters.physical_activity': 'Physical Activity',
                'parameters.physical_activity_desc': 'Physical activity level',
                'parameters.anxiety': 'Anxiety',
                'parameters.anxiety_desc': 'Level of anxiety experienced',
                'parameters.calm': 'Calmness',
                'parameters.calm_desc': 'Level of calmness experienced',
                'parameters.notes': 'Notes',
                'parameters.notes_placeholder': 'Additional thoughts for today...',
                'parameters.save': 'Save Parameters',
                'parameters.load': 'Load Parameters',
                'parameters.clear': 'Clear Form',
                'parameters.home': 'Home',
                'parameters.saved': 'Parameters saved successfully!',
                'parameters.loaded': 'Parameters loaded for',
                'parameters.cleared': 'Form cleared',
                'parameters.no_saved': 'No saved parameters for this date',
                'parameters.today_label': 'Today',
                'error.saving': 'Error saving parameters',
                'privacy.public': 'General',
'privacy.class_b': 'Close Friends',
'privacy.class_a': 'Family',
'privacy.private': 'Private',
                'error.loading': 'Error loading parameters',
                // Common UI elements
                'common.back_to_following': '← Back to Connections',
                'common.monday': 'Mon',
                'common.tuesday': 'Tue',
                'common.wednesday': 'Wed',
                'common.thursday': 'Thu',
                'common.friday': 'Fri',
                'common.saturday': 'Sat',
                'common.sunday': 'Sun',
                'common.today': 'Today',
                'following.your_level_of_access': 'Your Level of Access:',
                'following.view_full_profile': 'View Full Profile',
                'following.circles': 'Circles',
                'alerts.wellness_alert': 'Wellness Alert for',
                'alerts.mood_low': '\'s mood has been at low levels',
                'alerts.energy_low': '\'s energy has been at low levels',
                // Tooltip help texts
                'tooltip.mood': 'How good or bad have you felt today?\n\n1 = Bad - Feeling down, sad, or low\n2 = Below average - Not your best, but managing\n3 = Okay - Reasonably stable or neutral\n4 = Good - Feeling positive, content, or upbeat\n\nRemember: Mood fluctuates naturally day to day. You\'re tracking patterns over time to understand yourself better, not judging individual days. Even difficult days provide valuable information.',
                'tooltip.energy': 'This tracks your physical stamina and mental sharpness throughout the day.\n\n1 = Depleted - Exhausted, struggling to focus or complete basic tasks\n2 = Low - Tired and running on reserves, everything feels effortful\n3 = Moderate - Decent energy to get things done, can focus reasonably well, some fatigue by day\'s end\n4 = High - Energized and alert, easy to focus and accomplish tasks, feeling capable\n\nRemember: Low energy isn\'t laziness - it\'s information. Many factors affect energy (sleep, stress, nutrition, health). Tracking patterns helps you identify what supports or drains you.',
                'tooltip.sleep_quality': 'This tracks how well you slept, not just how long. Quality matters as much as quantity, and one rough night doesn\'t define a pattern.\n\n1 = Poor - Barely slept or very disrupted, woke unrefreshed\n2 = Restless - Some sleep but frequently woke, still tired\n3 = Fair - Slept reasonably well with minor interruptions\n4 = Good - Slept soundly, woke feeling refreshed\n\nRemember: Sleep is affected by stress, environment, health, and many other factors. You\'re tracking patterns to understand what helps or hinders your rest, not to achieve perfect sleep every night.',
                'tooltip.physical_activity': 'This scale captures your overall physical activity - considering both how long and how intensely you moved today.\n\n1 = Minimal - Rest day, very light movement, or brief activity (under 15 min)\n2 = Light - Short activity (15-30 min) at easy pace, OR longer gentle movement (Examples: short walk, stretching, light household tasks)\n3 = Moderate - 30-60 min of moderate activity OR shorter vigorous activity (Examples: brisk walk, active errands, standard workout)\n4 = Substantial - Extended activity (60+ min), high-intensity workout, OR multiple activity sessions\n\nRemember: This tracks your movement patterns, not your worth. Rest is essential. The goal is awareness and gradual progress, not perfection.',
                'tooltip.anxiety': 'Anxiety is a normal human emotion that everyone experiences. This scale tracks how much anxiety interferes with your daily life, not whether you feel anxious at all.\n\n1 = Manageable - Feeling calm or any anxiety present doesn\'t interfere with activities\n2 = Noticeable - Some anxiety, but still able to do what you need to do\n3 = Challenging - Anxiety is making some activities difficult\n4 = Overwhelming - Anxiety is significantly interfering with daily functioning\n\nRemember: The goal isn\'t to eliminate all anxiety, but to keep it at levels where you can still engage with your life.',
                'tooltip.calm': 'This scale tracks your overall sense of calm and emotional ease throughout the day.\n\n1 = Overwhelmed - Significant distress interfering with daily functioning\n2 = Uneasy - Noticeable tension making some activities difficult\n3 = Settled - Generally at ease, minor tension doesn\'t interfere\n4 = Serene - Feeling calm and emotionally balanced\n\nRemember: The goal isn\'t perfection, but maintaining levels where you can engage with your life.',
                // Invite CTA translations
                'invite.cta_title': '🎉 Great job tracking your wellness!',
                'invite.cta_subtitle': 'Share your journey with others:',
                'invite.copy_link': '📋 Copy Your Invite Link',
                'invite.invite_friends': '👥 Invite Friends',
                'invite.find_people': '🔍 Find People to Connect With',
                'invite.link_copied': 'Invite link copied to clipboard! 📋',
                'invite.search_users': 'Search users to invite',
                'follow.search_users': 'Search users to connect with',
                // K5: AI reflection prompt
                'ai.reflection_title': 'Reflection Prompt',
                'ai.reflection_placeholder': 'Write your reflection here...',
                'ai.save_reflection': 'Save Reflection',
                'ai.reflection_empty': 'Please write something before saving.',
                // G9: ML-based check-in feedback
                'ai.feedback_title': 'Personal Insight',
                'ai.feedback_dismiss': 'Dismiss',
                'ai.feedback_turn_off': 'Turn off insights'
            });
        }

        // Hebrew translations
        if (!window.i18n.translations.he['parameters.mood']) {
            Object.assign(window.i18n.translations.he, {
                'parameters.title': 'יומן',
                'parameters.select_date': 'בחר תאריך',
                'parameters.mood': 'מצב רוח',
                'parameters.mood_desc': 'מצב רגשי כללי',
                'parameters.energy': 'אנרגיה',
                'parameters.energy_desc': 'רמות אנרגיה פיזית ומנטלית',
                'parameters.sleep_quality': 'איכות שינה',
                'parameters.sleep_quality_desc': 'איכות השינה',
                'parameters.physical_activity': 'פעילות גופנית',
                'parameters.physical_activity_desc': 'רמת פעילות גופנית',
                'parameters.anxiety': 'חרדה',
                'parameters.anxiety_desc': 'רמת החרדה שחוויתי',
                'parameters.calm': 'שלווה',
                'parameters.calm_desc': 'רמת השלווה שחוויתי',
                'parameters.notes': 'הערות',
                'parameters.notes_placeholder': 'מחשבות נוספות להיום...',
                'parameters.save': 'שמור פרמטרים',
                'parameters.load': 'טען פרמטרים',
                'parameters.clear': 'נקה טופס',
                'parameters.home': 'בית',
                'parameters.saved': 'הפרמטרים נשמרו בהצלחה!',
                'parameters.loaded': 'פרמטרים נטענו עבור',
                'parameters.cleared': 'הטופס נוקה',
                'parameters.no_saved': 'אין פרמטרים שמורים לתאריך זה',
                'parameters.today_label': 'היום',
                'error.saving': 'שגיאה בשמירת פרמטרים',
                'privacy.public': 'כללי',
'privacy.class_b': 'חברים קרובים',
'privacy.class_a': 'משפחה',
'privacy.private': 'פרטי',
                'error.loading': 'שגיאה בטעינת פרמטרים',
                // Common UI elements
                'common.back_to_following': '→ חזרה לחיבורים',
                'common.monday': 'ב\'',
                'common.tuesday': 'ג\'',
                'common.wednesday': 'ד\'',
                'common.thursday': 'ה\'',
                'common.friday': 'ו\'',
                'common.saturday': 'ש\'',
                'common.sunday': 'א\'',
                'common.today': 'היום',
                'following.your_level_of_access': ':רמת הגישה שלך',
                'following.view_full_profile': 'צפה בפרופיל המלא',
                'following.circles': 'מעגלים',
                'alerts.wellness_alert': 'התראת בריאות עבור',
                'alerts.mood_low': 'מצב הרוח היה נמוך מ-3.0 במשך 3 ימים רצופים',
                'alerts.energy_low': 'האנרגיה הייתה נמוכה מ-3.0 במשך 3 ימים רצופים',
                // Tooltip help texts
                'tooltip.mood': 'עד כמה הרגשת טוב או רע היום?\n\n1 = רע - מרגיש מדוכא, עצוב או שפל\n2 = מתחת לממוצע - לא במיטבך, אבל מתמודד\n3 = בסדר - יציב או נייטרלי באופן סביר\n4 = טוב - מרגיש חיובי, שבע רצון או אופטימי\n\nזכור: מצב הרוח משתנה באופן טבעי מיום ליום. אתה עוקב אחר דפוסים לאורך זמן כדי להבין את עצמך טוב יותר, לא שופט ימים בודדים. גם ימים קשים מספקים מידע חשוב.',
                'tooltip.energy': 'זה עוקב אחר הסיבולת הפיזית והחדות המנטלית שלך לאורך היום.\n\n1 = מרוקן - מותש, מתקשה להתרכז או להשלים משימות בסיסיות\n2 = נמוך - עייף ורץ על רזרבות, הכל מרגיש מאמץ\n3 = בינוני - אנרגיה סבירה לעשות דברים, יכול להתרכז באופן סביר, קצת עייפות בסוף היום\n4 = גבוה - אנרגטי וערני, קל להתרכז ולהשיג משימות, מרגיש מסוגל\n\nזכור: אנרגיה נמוכה היא לא עצלות - זה מידע. גורמים רבים משפיעים על אנרגיה (שינה, מתח, תזונה, בריאות). מעקב אחר דפוסים עוזר לך לזהות מה תומך או מרוקן אותך.',
                'tooltip.sleep_quality': 'זה עוקב אחר איך ישנת, לא רק כמה זמן. איכות חשובה לא פחות מכמות, ולילה קשה אחד לא מגדיר דפוס.\n\n1 = גרוע - כמעט לא ישנתי או שינה מופרעת מאוד, התעוררתי לא רענן\n2 = חסר מנוחה - קצת שינה אבל התעוררתי הרבה, עדיין עייף\n3 = סביר - ישנתי באופן סביר עם הפרעות קלות\n4 = טוב - ישנתי היטב, התעוררתי רענן\n\nזכור: שינה מושפעת ממתח, סביבה, בריאות וגורמים רבים אחרים. אתה עוקב אחר דפוסים כדי להבין מה עוזר או מפריע למנוחה שלך, לא להשיג שינה מושלמת כל לילה.',
                'tooltip.physical_activity': 'סקאלה זו לוכדת את הפעילות הגופנית הכוללת שלך - בהתחשב גם בכמה זמן וגם באיזו עוצמה זזת היום.\n\n1 = מינימלי - יום מנוחה, תנועה קלה מאוד, או פעילות קצרה (פחות מ-15 דקות)\n2 = קל - פעילות קצרה (15-30 דקות) בקצב קל, או תנועה עדינה ארוכה יותר (דוגמאות: הליכה קצרה, מתיחות, משימות בית קלות)\n3 = בינוני - 30-60 דקות של פעילות בינונית או פעילות אינטנסיבית קצרה יותר (דוגמאות: הליכה מהירה, סידורים פעילים, אימון רגיל)\n4 = משמעותי - פעילות ממושכת (60+ דקות), אימון באינטנסיביות גבוהה, או מספר מפגשי פעילות\n\nזכור: זה עוקב אחר דפוסי התנועה שלך, לא הערך שלך. מנוחה חיונית. המטרה היא מודעות והתקדמות הדרגתית, לא שלמות.',
                'tooltip.anxiety': 'חרדה היא רגש אנושי נורמלי שכולם חווים. סקאלה זו עוקבת אחר כמה חרדה מפריעה לחיי היומיום שלך, לא האם אתה מרגיש חרד בכלל.\n\n1 = ניתן לניהול - מרגיש רגוע או כל חרדה קיימת לא מפריעה לפעילויות\n2 = מורגש - קצת חרדה, אבל עדיין מסוגל לעשות מה שצריך\n3 = מאתגר - חרדה מקשה על חלק מהפעילויות\n4 = מציף - חרדה מפריעה משמעותית לתפקוד היומיומי\n\nזכור: המטרה אינה לחסל את כל החרדה, אלא לשמור עליה ברמות שבהן אתה עדיין יכול לעסוק בחיים שלך.',
                'tooltip.calm': 'סולם זה עוקב אחר תחושת השלווה והשקט הרגשי שלך לאורך היום.\n\n1 = מוצף - מצוקה משמעותית המפריעה לתפקוד היומיומי\n2 = לא נוח - מתח מורגש המקשה על חלק מהפעילויות\n3 = מיושב - בדרך כלל רגוע, מתח קל לא מפריע\n4 = שליו - מרגיש רגוע ומאוזן רגשית\n\nזכור: המטרה היא לא שלמות, אלא לשמור על רמות שבהן אתה יכול להיות מעורב בחייך.',
                // Invite CTA translations
                'invite.cta_title': '🎉 עבודה מצוינת במעקב אחר הבריאות שלך!',
                'invite.cta_subtitle': 'שתף את המסע שלך עם אחרים:',
                'invite.copy_link': '📋 העתק את קישור ההזמנה שלך',
                'invite.invite_friends': '👥 הזמן חברים',
                'invite.find_people': '🔍 מצא אנשים לעקוב',
                'invite.link_copied': 'קישור ההזמנה הועתק ללוח! 📋',
                'invite.search_users': 'חפש משתמשים להזמנה',
                'follow.search_users': 'חפש משתמשים להתחבר',
                'ai.reflection_title': 'שאלת רפלקציה',
                'ai.reflection_placeholder': 'כתוב/י את הרפלקציה שלך כאן...',
                'ai.save_reflection': 'שמור רפלקציה',
                'ai.reflection_empty': 'אנא כתוב/י משהו לפני השמירה.',
                // G9: ML-based check-in feedback
                'ai.feedback_title': 'תובנה אישית',
                'ai.feedback_dismiss': 'סגור',
                'ai.feedback_turn_off': 'כבה תובנות'
            });
        }

        // Arabic translations
        if (!window.i18n.translations.ar['parameters.mood']) {
            Object.assign(window.i18n.translations.ar, {
                'parameters.title': 'المذكرة',
                'parameters.select_date': 'اختر التاريخ',
                'parameters.mood': 'المزاج',
                'parameters.mood_desc': 'الحالة العاطفية العامة',
                'parameters.energy': 'الطاقة',
                'parameters.energy_desc': 'مستويات الطاقة الجسدية والعقلية',
                'parameters.sleep_quality': 'جودة النوم',
                'parameters.sleep_quality_desc': 'جودة النوم',
                'parameters.physical_activity': 'النشاط البدني',
                'parameters.physical_activity_desc': 'مستوى النشاط البدني',
                'parameters.anxiety': 'القلق',
                'parameters.anxiety_desc': 'مستوى القلق المُجرب',
                'parameters.calm': 'السكينة',
                'parameters.calm_desc': 'مستوى السكينة المُجرب',
                'parameters.notes': 'ملاحظات',
                'parameters.notes_placeholder': 'أفكار إضافية لليوم...',
                'parameters.save': 'حفظ المعاملات',
                'parameters.load': 'تحميل المعاملات',
                'parameters.clear': 'مسح النموذج',
               'parameters.home': 'الصفحة الرئيسية',
                'parameters.saved': 'تم حفظ المعاملات بنجاح!',
                'parameters.loaded': 'تم تحميل المعاملات لـ',
                'parameters.cleared': 'تم مسح النموذج',
                'parameters.no_saved': 'لا توجد معاملات محفوظة لهذا التاريخ',
                'parameters.today_label': 'اليوم',
                'error.saving': 'خطأ في حفظ المعاملات',
                'privacy.public': 'عام',
'privacy.class_b': 'الأصدقاء المقربون',
'privacy.class_a': 'العائلة',
'privacy.private': 'خاص',
                'error.loading': 'خطأ في تحميل المعاملات',
                // Common UI elements
                'common.back_to_following': '→ العودة إلى الاتصالات',
                'common.monday': 'الاثنين',
                'common.tuesday': 'الثلاثاء',
                'common.wednesday': 'الأربعاء',
                'common.thursday': 'الخميس',
                'common.friday': 'الجمعة',
                'common.saturday': 'السبت',
                'common.sunday': 'الأحد',
                'common.today': 'اليوم',
                'following.your_level_of_access': ':مستوى وصولك',
                'following.view_full_profile': 'عرض الملف الشخصي الكامل',
                'following.circles': 'الدوائر',
                'alerts.wellness_alert': 'تنبيه العافية لـ',
                'alerts.mood_low': 'كان المزاج أقل من 3.0 لمدة 3 أيام متتالية',
                'alerts.energy_low': 'كانت الطاقة أقل من 3.0 لمدة 3 أيام متتالية',
                // Tooltip help texts
                'tooltip.mood': 'كيف شعرت اليوم - جيد أم سيء؟\n\n1 = سيء - تشعر بالإحباط أو الحزن أو الانخفاض\n2 = أقل من المتوسط - لست في أفضل حالاتك، لكنك تتدبر أمرك\n3 = بخير - مستقر أو محايد بشكل معقول\n4 = جيد - تشعر بالإيجابية أو الرضا أو التفاؤل\n\nتذكر: المزاج يتقلب بشكل طبيعي من يوم لآخر. أنت تتتبع الأنماط بمرور الوقت لفهم نفسك بشكل أفضل، وليس للحكم على الأيام الفردية. حتى الأيام الصعبة توفر معلومات قيمة.',
                'tooltip.energy': 'هذا يتتبع قدرتك البدنية وحدتك الذهنية طوال اليوم.\n\n1 = مستنفد - منهك، تكافح للتركيز أو إكمال المهام الأساسية\n2 = منخفض - متعب وتعمل على الاحتياطي، كل شيء يبدو مرهقاً\n3 = معتدل - طاقة جيدة لإنجاز الأمور، يمكنك التركيز بشكل معقول، بعض الإرهاق بنهاية اليوم\n4 = عالي - نشيط ومنتبه، سهل التركيز وإنجاز المهام، تشعر بالقدرة\n\nتذكر: الطاقة المنخفضة ليست كسلاً - إنها معلومات. عوامل كثيرة تؤثر على الطاقة (النوم، التوتر، التغذية، الصحة). تتبع الأنماط يساعدك على تحديد ما يدعمك أو يستنزفك.',
                'tooltip.sleep_quality': 'هذا يتتبع مدى جودة نومك، وليس فقط المدة. الجودة مهمة بقدر الكمية، وليلة صعبة واحدة لا تحدد نمطاً.\n\n1 = سيء - بالكاد نمت أو نوم مضطرب جداً، استيقظت غير منتعش\n2 = مضطرب - بعض النوم لكن استيقظت كثيراً، لا زلت متعباً\n3 = مقبول - نمت بشكل معقول مع انقطاعات طفيفة\n4 = جيد - نمت بعمق، استيقظت منتعشاً\n\nتذكر: النوم يتأثر بالتوتر والبيئة والصحة وعوامل أخرى كثيرة. أنت تتتبع الأنماط لفهم ما يساعد أو يعيق راحتك، وليس لتحقيق نوم مثالي كل ليلة.',
                'tooltip.physical_activity': 'هذا المقياس يلتقط نشاطك البدني الكلي - مع الأخذ بعين الاعتبار المدة والشدة.\n\n1 = الحد الأدنى - يوم راحة، حركة خفيفة جداً، أو نشاط قصير (أقل من 15 دقيقة)\n2 = خفيف - نشاط قصير (15-30 دقيقة) بوتيرة سهلة، أو حركة لطيفة أطول (أمثلة: مشي قصير، تمدد، مهام منزلية خفيفة)\n3 = معتدل - 30-60 دقيقة من النشاط المعتدل أو نشاط مكثف أقصر (أمثلة: مشي سريع، مهام نشطة، تمرين عادي)\n4 = كبير - نشاط ممتد (60+ دقيقة)، تمرين عالي الشدة، أو جلسات نشاط متعددة\n\nتذكر: هذا يتتبع أنماط حركتك، وليس قيمتك. الراحة ضرورية. الهدف هو الوعي والتقدم التدريجي، وليس الكمال.',
                'tooltip.anxiety': 'القلق هو عاطفة إنسانية طبيعية يختبرها الجميع. هذا المقياس يتتبع مدى تدخل القلق في حياتك اليومية، وليس ما إذا كنت تشعر بالقلق على الإطلاق.\n\n1 = يمكن التحكم فيه - تشعر بالهدوء أو أي قلق موجود لا يتدخل في الأنشطة\n2 = ملحوظ - بعض القلق، لكن لا تزال قادراً على فعل ما تحتاجه\n3 = صعب - القلق يجعل بعض الأنشطة صعبة\n4 = طاغي - القلق يتدخل بشكل كبير في الأداء اليومي\n\nتذكر: الهدف ليس القضاء على كل القلق، بل الحفاظ عليه في مستويات حيث لا يزال بإمكانك الانخراط في حياتك.',
                'tooltip.calm': 'يتتبع هذا المقياس إحساسك العام بالهدوء والراحة النفسية طوال اليوم.\n\n1 = مرهق - ضغط كبير يتدخل في الأداء اليومي\n2 = غير مرتاح - توتر ملحوظ يجعل بعض الأنشطة صعبة\n3 = مستقر - مرتاح بشكل عام، التوتر الخفيف لا يتدخل\n4 = هادئ - أشعر بالهدوء والتوازن النفسي\n\nتذكر: الهدف ليس الكمال، بل الحفاظ على مستويات يمكنك فيها التفاعل مع حياتك.',
                // Invite CTA translations
                'invite.cta_title': '🎉 عمل رائع في تتبع صحتك!',
                'invite.cta_subtitle': 'شارك رحلتك مع الآخرين:',
                'invite.copy_link': '📋 انسخ رابط الدعوة الخاص بك',
                'invite.invite_friends': '👥 دعوة الأصدقاء',
                'invite.find_people': '🔍 ابحث عن أشخاص للمتابعة',
                'invite.link_copied': 'تم نسخ رابط الدعوة إلى الحافظة! 📋',
                'invite.search_users': 'البحث عن مستخدمين للدعوة',
                'follow.search_users': 'البحث عن مستخدمين للتواصل',
                'ai.reflection_title': 'سؤال للتأمل',
                'ai.reflection_placeholder': 'اكتب تأملك هنا...',
                'ai.save_reflection': 'حفظ التأمل',
                'ai.reflection_empty': 'يرجى كتابة شيء قبل الحفظ.',
                // G9: ML-based check-in feedback
                'ai.feedback_title': 'رؤية شخصية',
                'ai.feedback_dismiss': 'إغلاق',
                'ai.feedback_turn_off': 'إيقاف الرؤى'
            });
        }

        // Russian translations
        if (!window.i18n.translations.ru['parameters.mood']) {
            Object.assign(window.i18n.translations.ru, {
                'parameters.title': 'Дневник',
                'parameters.select_date': 'Выберите дату',
                'parameters.mood': 'Настроение',
                'parameters.mood_desc': 'Общее эмоциональное состояние',
                'parameters.energy': 'Энергия',
                'parameters.energy_desc': 'Уровни физической и ментальной энергии',
                'parameters.sleep_quality': 'Качество сна',
                'parameters.sleep_quality_desc': 'Качество сна',
                'parameters.physical_activity': 'Физическая активность',
                'parameters.physical_activity_desc': 'Уровень физической активности',
                'parameters.anxiety': 'Тревожность',
                'parameters.anxiety_desc': 'Уровень испытанной тревожности',
                'parameters.calm': 'Умиротворение',
                'parameters.calm_desc': 'Уровень испытанного умиротворения',
                'parameters.notes': 'Заметки',
                'parameters.notes_placeholder': 'Дополнительные мысли на сегодня...',
                'parameters.save': 'Сохранить параметры',
                'parameters.load': 'Загрузить параметры',
                'parameters.clear': 'Очистить форму',
                'parameters.home': 'Главная',
                'parameters.saved': 'Параметры успешно сохранены!',
                'parameters.loaded': 'Параметры загружены для',
                'parameters.cleared': 'Форма очищена',
                'parameters.no_saved': 'Нет сохраненных параметров для этой даты',
                'parameters.today_label': 'Сегодня',
                'error.saving': 'Ошибка сохранения параметров',
                'privacy.public': 'Общий',
'privacy.class_b': 'Близкие друзья',
'privacy.class_a': 'Семья',
'privacy.private': 'Приватный',
                'error.loading': 'Ошибка загрузки параметров',
                // Common UI elements
                'common.back_to_following': '← Назад к контактам',
                'common.monday': 'Пн',
                'common.tuesday': 'Вт',
                'common.wednesday': 'Ср',
                'common.thursday': 'Чт',
                'common.friday': 'Пт',
                'common.saturday': 'Сб',
                'common.sunday': 'Вс',
                'common.today': 'Сегодня',
                'following.your_level_of_access': 'Ваш уровень доступа:',
                'following.view_full_profile': 'Просмотреть полный профиль',
                'following.circles': 'Круги',
                'alerts.wellness_alert': 'Предупреждение о здоровье для',
                'alerts.mood_low': 'настроение было ниже 3.0 в течение 3 дней подряд',
                'alerts.energy_low': 'энергия была ниже 3.0 в течение 3 дней подряд',
                // Tooltip help texts
                'tooltip.mood': 'Насколько хорошо или плохо вы себя чувствовали сегодня?\n\n1 = Плохо - Чувствуете себя подавленным, грустным или упавшим\n2 = Ниже среднего - Не в лучшей форме, но справляетесь\n3 = Нормально - Достаточно стабильное или нейтральное состояние\n4 = Хорошо - Чувствуете себя позитивно, довольным или оптимистичным\n\nПомните: Настроение естественно колеблется день ото дня. Вы отслеживаете закономерности со временем, чтобы лучше понять себя, а не осуждать отдельные дни. Даже трудные дни дают ценную информацию.',
                'tooltip.energy': 'Это отслеживает вашу физическую выносливость и умственную остроту в течение дня.\n\n1 = Истощён - Измотан, трудно сосредоточиться или выполнить базовые задачи\n2 = Низкая - Устал и работаете на резервах, всё требует усилий\n3 = Умеренная - Достаточно энергии для выполнения дел, можете сносно концентрироваться, некоторая усталость к концу дня\n4 = Высокая - Энергичный и бодрый, легко сосредоточиться и выполнять задачи, чувствуете себя способным\n\nПомните: Низкая энергия - это не лень, это информация. Многие факторы влияют на энергию (сон, стресс, питание, здоровье). Отслеживание закономерностей помогает определить, что вас поддерживает или истощает.',
                'tooltip.sleep_quality': 'Это отслеживает качество вашего сна, а не только продолжительность. Качество важно не меньше количества, и одна плохая ночь не определяет закономерность.\n\n1 = Плохо - Почти не спал или очень прерывистый сон, проснулся неотдохнувшим\n2 = Беспокойный - Немного поспал, но часто просыпался, всё ещё устал\n3 = Нормально - Спал достаточно хорошо с незначительными прерываниями\n4 = Хорошо - Спал крепко, проснулся отдохнувшим\n\nПомните: На сон влияют стресс, окружение, здоровье и многие другие факторы. Вы отслеживаете закономерности, чтобы понять, что помогает или мешает вашему отдыху, а не достичь идеального сна каждую ночь.',
                'tooltip.physical_activity': 'Эта шкала фиксирует вашу общую физическую активность - учитывая как продолжительность, так и интенсивность.\n\n1 = Минимальная - День отдыха, очень лёгкое движение или короткая активность (менее 15 мин)\n2 = Лёгкая - Короткая активность (15-30 мин) в лёгком темпе ИЛИ более длительное мягкое движение (Примеры: короткая прогулка, растяжка, лёгкие домашние дела)\n3 = Умеренная - 30-60 мин умеренной активности ИЛИ более короткая интенсивная активность (Примеры: быстрая ходьба, активные дела, обычная тренировка)\n4 = Значительная - Продолжительная активность (60+ мин), высокоинтенсивная тренировка ИЛИ несколько сессий активности\n\nПомните: Это отслеживает ваши двигательные паттерны, а не вашу ценность. Отдых необходим. Цель - осознанность и постепенный прогресс, а не совершенство.',
                'tooltip.anxiety': 'Тревога - это нормальная человеческая эмоция, которую испытывают все. Эта шкала отслеживает, насколько тревога мешает вашей повседневной жизни, а не испытываете ли вы тревогу вообще.\n\n1 = Управляемая - Чувствуете спокойствие или имеющаяся тревога не мешает деятельности\n2 = Заметная - Некоторая тревога, но всё ещё можете делать то, что нужно\n3 = Сложная - Тревога затрудняет некоторые виды деятельности\n4 = Подавляющая - Тревога значительно мешает повседневному функционированию\n\nПомните: Цель не в том, чтобы устранить всю тревогу, а в том, чтобы поддерживать её на уровне, при котором вы всё ещё можете жить своей жизнью.',
                'tooltip.calm': 'Эта шкала отслеживает ваше общее чувство спокойствия и эмоционального комфорта в течение дня.\n\n1 = Подавлен - Значительный стресс мешает повседневному функционированию\n2 = Неспокоен - Заметное напряжение затрудняет некоторые виды деятельности\n3 = Уравновешен - В целом спокоен, небольшое напряжение не мешает\n4 = Безмятежен - Чувствую спокойствие и эмоциональный баланс\n\nПомните: Цель не в совершенстве, а в поддержании уровней, при которых вы можете участвовать в своей жизни.',
                // Invite CTA translations
                'invite.cta_title': '🎉 Отличная работа по отслеживанию вашего здоровья!',
                'invite.cta_subtitle': 'Поделитесь своим путешествием с другими:',
                'invite.copy_link': '📋 Скопировать ссылку-приглашение',
                'invite.invite_friends': '👥 Пригласить друзей',
                'invite.find_people': '🔍 Найти людей для подписки',
                'invite.link_copied': 'Ссылка-приглашение скопирована в буфер обмена! 📋',
                'invite.search_users': 'Поиск пользователей для приглашения',
                'follow.search_users': 'Поиск пользователей для подписки',
                'ai.reflection_title': 'Вопрос для размышления',
                'ai.reflection_placeholder': 'Напишите ваше размышление здесь...',
                'ai.save_reflection': 'Сохранить размышление',
                'ai.reflection_empty': 'Пожалуйста, напишите что-нибудь перед сохранением.',
                // G9: ML-based check-in feedback
                'ai.feedback_title': 'Личный инсайт',
                'ai.feedback_dismiss': 'Закрыть',
                'ai.feedback_turn_off': 'Отключить инсайты'
            });
        }

        // Add month translations if missing
        const months = ['january', 'february', 'march', 'april', 'may', 'june',
                       'july', 'august', 'september', 'october', 'november', 'december'];

        months.forEach((month, index) => {
            const key = `month.${month}`;

            // English
            if (!window.i18n.translations.en[key]) {
                window.i18n.translations.en[key] = month.charAt(0).toUpperCase() + month.slice(1);
            }

            // Hebrew months
            const hebrewMonths = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני',
                                  'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];
            if (!window.i18n.translations.he[key]) {
                window.i18n.translations.he[key] = hebrewMonths[index];
            }

            // Arabic months
            const arabicMonths = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
                                  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
            if (!window.i18n.translations.ar[key]) {
                window.i18n.translations.ar[key] = arabicMonths[index];
            }

            // Russian months
            const russianMonths = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
                                   'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
            if (!window.i18n.translations.ru[key]) {
                window.i18n.translations.ru[key] = russianMonths[index];
            }
        });
    }
};

// Format date for display
// Format date for display
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Convert date format from backend to YYYY-MM-DD
function convertDateFormat(dateStr) {
    // Convert from "Fri, 10 Oct 2025 00:00:00 GMT" to "2025-10-10"
    const date = new Date(dateStr);
    return formatDate(date);
}

// Load saved dates from backend
async function loadSavedDates() {
    try {
        const response = await fetch('/api/parameters/dates');
        if (response.ok) {
            const data = await response.json();
            if (data.dates) {
                // Convert date formats
                const formattedDates = data.dates.map(convertDateFormat);
                datesWithData = new Set(formattedDates);
                localStorage.setItem('savedParameterDates', JSON.stringify(formattedDates));
                updateCalendar(); // Refresh to show green dots
            }
        }
    } catch (error) {
        console.error('Error loading saved dates:', error);
    }
}

// Show message function - FIXED SCOPE
window.showMessage = function(text, type = 'success', duration = 5000, isFlashy = false) {
    const container = document.getElementById('messageContainer');
    if (!container) {
        console.error('Message container not found');
        return;
    }

    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type} ${isFlashy ? 'flashy' : ''}`;

    if (isFlashy) {
        const flashyContent = document.createElement('div');
        flashyContent.className = 'flashy-content';

        const icon1 = document.createElement('span');
        icon1.className = 'flashy-icon';
        icon1.textContent = '🌿';  // A92: calm leaf (was a spinning star)

        const flashyText = document.createElement('p');
        flashyText.className = 'flashy-text';
        flashyText.textContent = text;

        const icon2 = document.createElement('span');
        icon2.className = 'flashy-icon';
        icon2.textContent = '';  // A92: single icon only (was a second spinning star)

        flashyContent.appendChild(icon1);
        flashyContent.appendChild(flashyText);
        flashyContent.appendChild(icon2);
        messageDiv.appendChild(flashyContent);

        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        messageDiv.textContent = text;
    }

    container.appendChild(messageDiv);

    setTimeout(() => {
        messageDiv.style.animation = 'fadeOut 0.5s ease-out';
        setTimeout(() => messageDiv.remove(), 500);
    }, duration);
};

// Main initialization function
// Main initialization function
function initializeParameters() {
    console.log('Initializing parameters system...');

    // Initialize global variables
    window.selectedPrivacy = window.selectedPrivacy || {};

    // Set default privacy to public for all parameters (matches backend default)
    // These will be overwritten when we auto-load today's saved data
    ['mood', 'energy', 'sleep_quality', 'physical_activity', 'anxiety', 'social_belonging', 'notes'].forEach(param => {
        if (!window.selectedPrivacy[param]) {
            window.selectedPrivacy[param] = 'private';
        }
    });

    // Add translations first
    addParameterTranslations();

    //  setTimeout(() => {
      //  fetchAllParameterDates();
   // }, 500);

    // Get container
    const container = document.getElementById('parametersContainer');
    if (!container) {
        console.error('Parameters container not found!');
        return;
    }

    // Clear any existing content
    container.innerHTML = '';

    // Create main structure with language selector and 5 categories
    const html = `
        <div class="parameters-page">
            <!-- Language Selector -->
            <!-- T40: Hidden on mobile since header bar has language selector -->
            <div class="language-selector-wrapper diary-content-lang-selector">
                <select id="languageSelector" class="language-selector">
                    <option value="en">English</option>
                    <option value="he">עברית</option>
                    <option value="ar">العربية</option>
                    <option value="ru">Русский</option>
                </select>
            </div>

            <div class="parameters-header">
                <h1 data-i18n="parameters.title">Diary</h1>
            </div>

            <div id="messageContainer"></div>

            <div class="parameters-card">
                <!-- Date Selection -->
                <div class="date-section">
                    <label data-i18n="parameters.select_date">Select Date</label>
                    <div class="date-controls">
                        <button class="date-nav-btn" onclick="previousMonth()">◀</button>
                        <div class="calendar-display">
                            <span id="currentMonthYear"></span>
                        </div>
                        <button class="date-nav-btn" onclick="nextMonth()">▶</button>
                    </div>
                    <div id="calendarGrid" class="calendar-grid"></div>
                </div>

                <!-- Parameters Section - ONLY 5 CATEGORIES -->
                <div class="parameters-section">
                  ${PARAMETER_CATEGORIES.map(category => {
    const privacy = window.selectedPrivacy[category.id] || 'private';
    return `
        <div class="parameter-item">
            <div class="parameter-header">
                <span class="parameter-emoji" data-category="${category.id}">${category.emoji}</span>
                <div class="parameter-info">
                    <span class="parameter-name" data-i18n="${category.nameKey}">${pt(category.nameKey)}</span>
                    <span class="tooltip-icon" data-tooltip-key="tooltip.${category.id}" onclick="showTooltip('${category.id}', event)" title="">ⓘ</span>
                    <span class="parameter-description" data-i18n="${category.descriptionKey}">${pt(category.descriptionKey)}</span>
                </div>
                <div class="privacy-selector">
          <select class="privacy-select"
        data-category="${category.id}"
        onchange="updatePrivacy('${category.id}', this.value)">
    <option value="private" data-i18n="privacy.private" ${privacy === 'private' ? 'selected' : ''}>
        Private
    </option>
    <option value="class_a" data-i18n="privacy.class_a" ${privacy === 'class_a' ? 'selected' : ''}>
        Family
    </option>
    <option value="class_b" data-i18n="privacy.class_b" ${privacy === 'class_b' ? 'selected' : ''}>
        Close Friends
    </option>
    <option value="public" data-i18n="privacy.public" ${privacy === 'public' ? 'selected' : ''}>
        General
    </option>
</select>
                    <span class="privacy-info-btn" onclick="showPrivacyInfoModal(event)" title="Privacy levels" style="cursor:pointer; font-size:16px; margin-inline-start:4px; vertical-align:middle; color:#6B8BA4;">🔒ⓘ</span>
                    <!-- T40: "Apply only for today" link - commented out for now (dropdown applies to all days by default)
                    <a href="#" class="apply-all-days-link" data-category="${category.id}"
                       onclick="event.preventDefault(); applyPrivacyOnlyToday('${category.id}')"
                       data-i18n="parameters.apply_only_today"
                       style="display:block; font-size:11px; color:#6B8BA4; text-align:center; margin-top:3px; text-decoration:underline; cursor:pointer;">Apply only for today</a>
                    -->
                </div>
            </div>
            <div class="rating-buttons" id="${category.id}-buttons">
                ${[1, 2, 3, 4].map(value => {
                    // EM1: Show emoji hint to the SIDE of endpoint buttons (1 and 4)
                    const hasEmojis = category.endEmojis && category.endEmojis.length === 2;
                    let emojiBeforeBtn = '';
                    let emojiAfterBtn = '';
                    if (hasEmojis && value === 1) {
                        emojiBeforeBtn = `<span class="rating-endpoint-emoji emoji-before" aria-hidden="true">${category.endEmojis[0]}</span>`;
                    } else if (hasEmojis && value === 4) {
                        emojiAfterBtn = `<span class="rating-endpoint-emoji emoji-after" aria-hidden="true">${category.endEmojis[1]}</span>`;
                    }
                    return `
                    ${emojiBeforeBtn}<button class="rating-button"
                            data-category="${category.id}"
                            data-value="${value}"
                            onclick="selectRating('${category.id}', ${value})">
                        <span class="rating-number">${value}</span>
                    </button>${emojiAfterBtn}`;
                }).join('')}
            </div>
        </div>
    `;
}).join('')}
                </div>

                <!-- Notes Section — NP1: includes privacy dropdown matching parameter cards -->
                <div class="notes-section">
                    <div class="notes-header">
                        <label data-i18n="parameters.notes">Notes</label>
                        <div class="privacy-selector">
                            <select class="privacy-select" id="notesPrivacySelect"
                                    data-category="notes"
                                    onchange="updatePrivacy('notes', this.value)">
                                <option value="private"  data-i18n="privacy.private">Private</option>
                                <option value="class_a"  data-i18n="privacy.class_a">Family</option>
                                <option value="class_b"  data-i18n="privacy.class_b">Close Friends</option>
                                <option value="public"   data-i18n="privacy.public">General</option>
                            </select>
                            <!-- T40: "Apply only for today" link - commented out for now
                            <a href="#" class="apply-all-days-link" data-category="notes"
                               onclick="event.preventDefault(); applyPrivacyOnlyToday('notes')"
                               data-i18n="parameters.apply_only_today"
                               style="display:block; font-size:11px; color:#6B8BA4; text-align:center; margin-top:3px; text-decoration:underline; cursor:pointer;">Apply only for today</a>
                            -->
                        </div>
                    </div>
                    <textarea id="notesInput" maxlength="2000"
                              data-i18n-placeholder="parameters.notes_placeholder"
                              placeholder="Additional thoughts for today..."></textarea>
                </div>

                <!-- Action Buttons -->
                <div class="action-buttons" style="justify-content: center;">
                    <button class="btn btn-primary" onclick="saveParameters()" data-i18n="parameters.save">Save Parameters</button>
                    <!-- LOAD BTN: Commented out per UX review
                    <button class="btn btn-secondary" onclick="loadParameters()" data-i18n="parameters.load">Load Parameters</button>
                    -->
                    <!-- T40: Clear Form button commented out per UX review - Save is centered
                    <button class="btn btn-clear" onclick="clearParameters()" data-i18n="parameters.clear">Clear Form</button>
                    -->
                    <!-- HOME BTN: Commented out - diary nav handles return home
                    <button class="btn btn-menu" onclick="goToHome()" data-i18n="parameters.home">Home</button>
                    -->
                </div>

                <!-- K6: AI Reflection Prompt (shown after save) — all text set by JS, no data-i18n -->
                <div id="aiReflectionBox" style="display: none; margin-top: 20px; background: linear-gradient(135deg, rgba(102, 126, 234, 0.06) 0%, rgba(118, 75, 162, 0.06) 100%); padding: 20px; border-radius: 12px; border: 1px solid rgba(102, 126, 234, 0.15);">
                    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px;">
                        <span style="font-size: 1.1em;">💭</span>
                        <h4 id="aiReflectionTitle" style="margin: 0; color: #667eea; font-size: 0.95rem;">Reflection Prompt</h4>
                        <span id="aiReflectionBadge" style="background: linear-gradient(135deg, #667eea, #764ba2); color: white; font-size: 0.6rem; padding: 2px 7px; border-radius: 10px; font-weight: 600; display: none;">AI</span>
                    </div>
                    <p id="aiReflectionPromptText" style="color: #333; line-height: 1.6; font-size: 0.95rem; font-style: italic; margin: 0 0 14px 0;"></p>
                    <textarea id="aiReflectionResponse" rows="3" style="width: 100%; border: 1px solid rgba(102, 126, 234, 0.25); border-radius: 8px; padding: 12px; font-family: inherit; font-size: 0.9rem; resize: vertical; background: rgba(255,255,255,0.7); outline: none; transition: border-color 0.2s;" placeholder="Write your reflection here..."></textarea>
                    <div style="display: flex; justify-content: flex-end; margin-top: 10px;">
                        <button id="aiReflectionSaveBtn" onclick="saveReflectionResponse()" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 8px 20px; border-radius: 8px; font-size: 0.85rem; cursor: pointer; font-weight: 600;">Save Reflection</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;

    // Add styles
    addParameterStyles();

    // Setup language selector (now async - uses .then() for non-blocking execution)
    setupLanguageSelector().then(() => {
        console.log('[INIT] Language selector setup complete');
    }).catch(err => {
        console.error('[INIT] Language selector setup error:', err);
    });

    // Initialize calendar
    updateCalendar();

    // Auto-load today's parameters (including privacy settings) from server
    // This fixes the issue where privacy settings reset after browser cache clear
    const todayStr = formatDate(new Date());
    setTimeout(async () => {
        try {
            const response = await fetch(`/api/parameters?date=${todayStr}`);
            if (response.ok) {
                const result = await response.json();
                // F21 (dormant bug): if the member already tapped another day, don't paint today's ratings/notes over
                // it. F21 rev 2: privacy is still loaded (it applies to all days, T40) unless that other day already
                // loaded its own; the first F21 version skipped privacy too.
                const _f21StillToday = formatDate(currentDate) === todayStr;
                if (!_f21StillToday && window._privacyLoadedFromServer) return;
                if (result.success && result.data) {
                    console.log('Auto-loaded today\'s parameters:', result.data);
                    
                    // Check if today has actual saved data (any non-zero parameter value)
                    const hasRealData = result.data.parameters && 
                        Object.values(result.data.parameters).some(v => v && v > 0);
                    
                    if (hasRealData) {
                        // Load privacy settings from today's saved data
                        ['mood', 'energy', 'sleep_quality', 'physical_activity', 'anxiety', 'social_belonging'].forEach(param => {
                            const privacyKey = `${param}_privacy`;
                            const privacyValue = result.data[privacyKey] || 'private';
                            
                            window.selectedPrivacy[param] = privacyValue;
                            
                            // Update the dropdown UI
                            const selector = document.querySelector(`select[data-category="${param}"]`);
                            if (selector) {
                                selector.value = privacyValue;
                            }
                        });
                        // NP1: Load notes privacy
                        const autoNotesPrivacy = result.data.notes_privacy || 'private';
                        window.selectedPrivacy.notes = autoNotesPrivacy;
                        const autoNotesSel = document.getElementById('notesPrivacySelect');
                        if (autoNotesSel) autoNotesSel.value = autoNotesPrivacy;
                        window._privacyLoadedFromServer = true;  // B7
                        // Also load ratings if they exist
                        if (_f21StillToday && result.data.parameters) {   // F21 rev 2
                            Object.keys(result.data.parameters).forEach(categoryId => {
                                let value = result.data.parameters[categoryId];
                                // T9b: Convert anxiety from storage to display value
                                if (categoryId === 'anxiety' && value != null && window.anxietyToDisplay) {
                                    value = window.anxietyToDisplay(value);
                                }
                                if (value) {
                                    selectRating(categoryId, value);
                                }
                            });
                        }
                        
                        // Load notes
                        const notesInput = document.getElementById('notesInput');
                        if (_f21StillToday && notesInput && result.data.notes) {   // F21 rev 2
                            notesInput.value = result.data.notes;
                        }
                    } else {
                        // No saved data for today - try to load privacy settings from most recent entry
                        console.log('No data for today, fetching most recent privacy settings...');
                        await loadMostRecentPrivacySettings();
                    }
                    
                    // F21 rev 3: tell the diary-draft block (parameters.html) that today's saved note is now in the form.
                    try { if (_f21StillToday && window.TSF21Diary && typeof window.TSF21Diary.loaded === 'function') window.TSF21Diary.loaded(todayStr); } catch (_) {}

                    // Apply emojis to reflect loaded privacy
                    applyEmojisToPrivacySelectors();
                }
            }
        } catch (error) {
            console.log('No saved parameters for today, trying to load recent privacy settings');
            // Try to load most recent privacy settings even if today's fetch fails
            await loadMostRecentPrivacySettings();
            applyEmojisToPrivacySelectors();
        }
    }, 200);


 //setTimeout(() => {
   //     loadSavedDates();
    //}, 500);

   console.log('Parameters system initialized successfully');

    // Call fetchAllParameterDates after a delay to ensure everything is loaded
    setTimeout(() => {
        if (typeof fetchAllParameterDates === 'function') {
            fetchAllParameterDates();
        }
    }, 1000);

  const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    setTimeout(() => checkMonthData(year, month), 100);


    // Apply translations
    if (window.i18n && window.i18n.applyLanguage) {
        window.i18n.applyLanguage();
    }

   console.log('Parameters system initialized successfully with language selector and 5 categories');

    // Apply emojis to privacy selectors after a brief delay
    setTimeout(applyEmojisToPrivacySelectors, 150);
    
    // P305 v1901 EMOJI FIX: Restore emojis after initialization completes
    setTimeout(() => {
        if (typeof restoreParameterEmojis === 'function') {
            restoreParameterEmojis();
        }
    }, 300);
}

// P101 FIX: Setup language selector with backend as source of truth
async function setupLanguageSelector() {
    console.log('[PS LANG DEBUG P101] ========================================');
    console.log('[PS LANG DEBUG P101] setupLanguageSelector() STARTED');
    console.log('[PS LANG DEBUG P101] Timestamp:', new Date().toISOString());
    
    const selector = document.getElementById('languageSelector');
    if (!selector) {
        console.error('[PS LANG DEBUG P101] ERROR: Selector not found!');
        return;
    }
    
    console.log('[PS LANG DEBUG P101] INITIAL STATE:');
    console.log('[PS LANG DEBUG P101]   selector.value:', selector.value);
    console.log('[PS LANG DEBUG P101]   localStorage.selectedLanguage:', localStorage.getItem('selectedLanguage'));
    console.log('[PS LANG DEBUG P101]   i18n.currentLanguage:', window.i18n?.currentLanguage);

    // P101 FIX: Check justLoggedIn flag FIRST - if just logged in, trust localStorage
    const justLoggedIn = sessionStorage.getItem('justLoggedIn');
    console.log('[PS LANG DEBUG P101] justLoggedIn flag:', justLoggedIn);
    
    let currentLang = null;
    let backendLang = null;
    
    if (justLoggedIn) {
        // User just logged in - localStorage was set at login time, trust it
        currentLang = localStorage.getItem('selectedLanguage') || 'en';
        console.log('[PS LANG DEBUG P101] justLoggedIn=true, using localStorage:', currentLang);
    } else {
        // Not just logged in - fetch from backend (SOURCE OF TRUTH)
        try {
            console.log('[PS LANG DEBUG P101] Fetching backend profile...');
            const profileResponse = await fetch('/api/user/profile', {
                credentials: 'include'
            });
            if (profileResponse.ok) {
                const profile = await profileResponse.json();
                backendLang = profile.preferred_language || profile.language;
                console.log('[PS LANG DEBUG P101] Backend language from profile:', backendLang);
            } else {
                console.log('[PS LANG DEBUG P101] Profile fetch failed, status:', profileResponse.status);
            }
        } catch (e) {
            console.error('[PS LANG DEBUG P101] Profile fetch error:', e);
        }

        // P101 FIX: Backend is SOURCE OF TRUTH - use it if available
        if (backendLang) {
            currentLang = backendLang;
            // Update localStorage to MATCH backend (not vice versa!)
            const oldLocal = localStorage.getItem('selectedLanguage');
            if (oldLocal !== currentLang) {
                console.log('[PS LANG DEBUG P101] Updating localStorage from', oldLocal, 'to', currentLang);
            }
            // T30c: ONLY write localStorage when we have confirmed backend language
            localStorage.setItem('selectedLanguage', currentLang);
            localStorage.setItem('userLanguage', currentLang);
            console.log('[PS LANG DEBUG P101] localStorage updated to:', currentLang);
        } else {
            // T30c FIX: Backend unavailable (401/not logged in) — use localStorage for UI
            // but DO NOT overwrite it. The fallback 'en' must not corrupt stored preference.
            currentLang = localStorage.getItem('selectedLanguage') || 
                          localStorage.getItem('userLanguage') ||
                          (window.i18n?.getCurrentLanguage?.()) ||
                          'en';
            console.log('[PS LANG DEBUG P101] Backend unavailable, using fallback (not writing localStorage):', currentLang);
        }
    }

    console.log('[PS LANG DEBUG P101] Resolved language:', currentLang);

    // T30c: localStorage write moved into the backend-confirmed branch above.
    // The justLoggedIn branch already has its own localStorage read; write it back
    // only for that case so the login-time choice is preserved.
    if (justLoggedIn) {
        localStorage.setItem('selectedLanguage', currentLang);
        localStorage.setItem('userLanguage', currentLang);
        console.log('[PS LANG DEBUG P101] localStorage updated (justLoggedIn) to:', currentLang);
    }

    // CRITICAL FIX: Set programmatic flag BEFORE setting selector value
    console.log('[PS LANG DEBUG P101] Setting selector value with programmatic flag...');
    window._updatingSelectorProgrammatically = true;
    selector.value = currentLang;
    window._updatingSelectorProgrammatically = false;
    console.log('[PS LANG DEBUG P101] Selector value set to:', selector.value);

    // Update i18n if available
    if (window.i18n && window.i18n.setLanguage) {
        console.log('[PS LANG DEBUG P101] Calling i18n.setLanguage...');
        await window.i18n.setLanguage(currentLang);
    }

    // Force a re-render of the selector to ensure it displays properly
    setTimeout(() => {
        if (!selector.value || selector.value === '') {
            console.warn('[PS LANG DEBUG P101] Selector empty after timeout, forcing to:', currentLang);
            window._updatingSelectorProgrammatically = true;
            selector.value = currentLang || 'en';
            window._updatingSelectorProgrammatically = false;
        }
    }, 10);

    // Track user interaction with the selector for this file too
    selector.addEventListener('mousedown', function() {
        console.log('[PS LANG P101] User mousedown on selector');
        window._userClickedLanguageSelector = true;
        window._lastLanguageSelectorInteraction = Date.now();
    });

    // Handle language change - only fires for USER-INITIATED changes
    selector.addEventListener('change', function() {
        console.log('[PS CHANGE DEBUG P101] ========================================');
        console.log('[PS CHANGE DEBUG P101] CHANGE EVENT FIRED');
        console.log('[PS CHANGE DEBUG P101] Timestamp:', new Date().toISOString());
        console.log('[PS CHANGE DEBUG P101] _updatingSelectorProgrammatically:', window._updatingSelectorProgrammatically);
        console.log('[PS CHANGE DEBUG P101] _userClickedLanguageSelector:', window._userClickedLanguageSelector);
        console.log('[PS CHANGE DEBUG P101] this.value:', this.value);
        
        // FIX: Skip if being updated programmatically
        if (window._updatingSelectorProgrammatically) {
            console.log('[PS CHANGE DEBUG P101] Programmatic update - SKIPPING');
            console.log('[PS CHANGE DEBUG P101] ========================================');
            return;
        }
        
        const newLang = this.value;
        const storedLang = localStorage.getItem('selectedLanguage');
        const timeSinceInteraction = Date.now() - (window._lastLanguageSelectorInteraction || 0);
        
        console.log('[PS CHANGE DEBUG P101] New language:', newLang);
        console.log('[PS CHANGE DEBUG P101] Stored language:', storedLang);
        console.log('[PS CHANGE DEBUG P101] Time since interaction:', timeSinceInteraction, 'ms');
        
        // FIX: Validate the new language - if empty, restore from localStorage
        if (!newLang || newLang === '') {
            console.error('[PS CHANGE DEBUG P101] EMPTY LANGUAGE - restoring to:', storedLang || 'en');
            window._updatingSelectorProgrammatically = true;
            this.value = storedLang || 'en';
            window._updatingSelectorProgrammatically = false;
            console.log('[PS CHANGE DEBUG P101] ========================================');
            return;
        }

        // P101 FIX: Double-check that this is a real user interaction
        // If not, block the change and restore to stored value
        const isRealUserInteraction = window._userClickedLanguageSelector && timeSinceInteraction < 10000;
        if (!isRealUserInteraction && newLang !== storedLang) {
            console.error('[PS CHANGE DEBUG P101] SUSPICIOUS CHANGE BLOCKED!');
            console.error('[PS CHANGE DEBUG P101]   Not a confirmed user interaction');
            console.error('[PS CHANGE DEBUG P101]   Restoring to:', storedLang);
            window._updatingSelectorProgrammatically = true;
            this.value = storedLang || 'en';
            window._updatingSelectorProgrammatically = false;
            console.log('[PS CHANGE DEBUG P101] ========================================');
            return;
        }

        console.log('[PS CHANGE DEBUG P101] Valid user-initiated change to:', newLang);
        
        // Save to localStorage BEFORE any other actions
        localStorage.setItem('selectedLanguage', newLang);
        localStorage.setItem('userLanguage', newLang);

        // Update i18n if available
        if (window.i18n && window.i18n.setLanguage) {
            window.i18n.setLanguage(newLang);
        }

        // Update RTL
        const rtlLanguages = ['ar', 'he'];
        if (rtlLanguages.includes(newLang)) {
            document.body.setAttribute('dir', 'rtl');
        } else {
            document.body.setAttribute('dir', 'ltr');
        }

        // Update translations
        updateTranslations();

        // Send to server to save preference - ONLY for user-initiated changes
        console.log('[PS CHANGE DEBUG P101] POSTing to /api/user/language:', newLang);
        if (window.fetch) {
            // CRITICAL: Set flag to allow this POST through the interceptor
            window._allowLanguagePost = true;
            console.log('[PS CHANGE DEBUG P101] Set _allowLanguagePost = true');
            
            fetch('/api/user/language', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ language: newLang, preferred_language: newLang })
            }).then(resp => {
                console.log('[PS CHANGE DEBUG P101] POST response status:', resp.status);
            }).catch(err => {
                console.error('[PS CHANGE DEBUG P101] POST error:', err);
            });
        }
        
        // Reset the user interaction flag
        window._userClickedLanguageSelector = false;
        
        console.log('[PS CHANGE DEBUG P101] ========================================');
    });

    // Set initial RTL direction based on current language
    const rtlLanguages = ['ar', 'he'];
    if (rtlLanguages.includes(currentLang)) {
        document.body.setAttribute('dir', 'rtl');
    } else {
        document.body.setAttribute('dir', 'ltr');
    }

    // Apply translations after setting language
    if (typeof updateTranslations === 'function') {
        updateTranslations();
    }
    
    console.log('[PS LANG DEBUG P101] FINAL STATE:');
    console.log('[PS LANG DEBUG P101]   selector.value:', selector.value);
    console.log('[PS LANG DEBUG P101]   localStorage.selectedLanguage:', localStorage.getItem('selectedLanguage'));
    console.log('[PS LANG DEBUG P101] setupLanguageSelector() COMPLETED');
    console.log('[PS LANG DEBUG P101] ========================================');
}

// Add parameter-specific styles
function addParameterStyles() {
    if (document.getElementById('parameterStyles')) return;

    const style = document.createElement('style');
    style.id = 'parameterStyles';
    style.textContent = `
        .parameters-page {
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            position: relative;
        }

        /* Language Selector */
        .language-selector-wrapper {
            position: absolute;
            top: 20px;
            right: 20px;
            z-index: 100;
        }

        [dir="rtl"] .language-selector-wrapper {
            right: auto;
            left: 20px;
        }

        .language-selector {
            padding: 8px 12px;
            border: 2px solid #5A7A93;
            border-radius: 8px;
            background: white;
            color: #5A7A93;
            font-weight: 600;
            cursor: pointer;
            min-width: 120px;
            font-size: 14px;
        }

        .language-selector:hover {
            background: #f8f9fa;
        }

        .parameters-header {
            text-align: center;
            margin-bottom: 30px;
            margin-top: 60px;
        }

        .parameters-header h1 {
            color: white;
            font-size: 2.5em;
            margin: 0;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }

        .parameters-card {
            background: white;
            border-radius: 15px;
            padding: 30px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            box-sizing: border-box;
            max-width: 100%;
        }

        .date-section {
            margin-bottom: 30px;
        }

        .date-section label {
            display: block;
            font-weight: 600;
            color: #333;
            margin-bottom: 15px;
            font-size: 1.1em;
        }

        .date-controls {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 20px;
            margin-bottom: 20px;
        }

        .date-nav-btn {
            background: linear-gradient(135deg, #5A7A93 0%, #7B6BA0 100%);
            color: white;
            border: none;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            font-size: 18px;
            cursor: pointer;
            transition: transform 0.3s ease;
        }

        .date-nav-btn:hover {
            transform: scale(1.1);
        }

        .calendar-display {
            font-size: 1.3em;
            font-weight: 600;
            color: #333;
            min-width: 200px;
            text-align: center;
        }

        .calendar-grid {
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 8px;
            margin-top: 15px;
            max-width: 100%;
        }

        .calendar-day {
            padding: 10px;
            text-align: center;
            border: 2px solid #e0e0e0;
            border-radius: 8px;
            cursor: pointer;
            background: white;
            transition: all 0.3s ease;
            box-sizing: border-box;
            min-width: 0;
        }

        .calendar-day:hover {
            background: #f0f0f0;
            transform: translateY(-2px);
        }

        .calendar-day.selected {
            background: linear-gradient(135deg, #5A7A93 0%, #7B6BA0 100%);
            color: white;
            border-color: #5A7A93;
        }

        .calendar-day.today {
            border-color: #5A7A93;
            font-weight: bold;
        }


.calendar-day.has-data {
    position: relative;
}

.data-indicator {
    position: absolute;
    bottom: 2px;
    left: 50%;
    transform: translateX(-50%);
    color: #10b981;
    font-size: 8px;
}



        .parameters-section {
            margin: 30px 0;
        }

        .parameter-item {
            margin-bottom: 25px;
            padding: 20px;
            background: #f8f9fa;
            border-radius: 10px;
        }

        .parameter-header {
            display: flex;
            align-items: center;
            margin-bottom: 15px;
        }

        .parameter-emoji {
            font-size: 2em;
            margin-inline-end: 15px;
        }

        .parameter-info {
            display: flex;
            flex-direction: column;
        }

        .parameter-name {
            font-weight: 600;
            font-size: 1.1em;
            color: #333;
        }

        .tooltip-icon {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 18px;
            height: 18px;
            border-radius: 50%;
            background: #5A7A93;
            color: white;
            font-size: 12px;
            font-weight: bold;
            cursor: pointer;
            margin-inline-start: 8px;
            vertical-align: middle;
            transition: all 0.2s ease;
            font-style: normal;
        }

        .tooltip-icon:hover {
            background: #7B6BA0;
            transform: scale(1.1);
        }

        .tooltip-modal {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.2s ease;
        }

        .tooltip-content {
            background: white;
            border-radius: 15px;
            padding: 25px;
            max-width: 500px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
            position: relative;
        }

        .tooltip-content h3 {
            margin: 0 0 15px 0;
            color: #5A7A93;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .tooltip-content p {
            margin: 0;
            line-height: 1.6;
            color: #333;
            white-space: pre-line;
        }

        .tooltip-close {
            position: absolute;
            top: 15px;
            right: 15px;
            background: #f0f0f0;
            border: none;
            width: 30px;
            height: 30px;
            border-radius: 50%;
            cursor: pointer;
            font-size: 18px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.2s ease;
        }

        .tooltip-close:hover {
            background: #e0e0e0;
            transform: scale(1.1);
        }

        [dir="rtl"] .tooltip-close {
            right: auto;
            left: 15px;
        }

        .parameter-description {
            font-size: 0.9em;
            color: #666;
            margin-top: 3px;
        }

        .rating-buttons {
            display: flex;
            gap: 6px;
            justify-content: center;
            align-items: center;
        }

        .rating-button {
            width: 60px;
            height: 60px;
            border: 2px solid #ddd;
            background: white;
            border-radius: 10px;
            font-size: 1.3em;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            color: #333;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 4px 2px;
            box-sizing: border-box;
        }

        /* EM1: Emojis positioned to the SIDE of endpoint buttons */
        .rating-endpoint-emoji {
            font-size: 1.3em;
            line-height: 1;
            display: flex;
            align-items: center;
            flex-shrink: 0;
            /* Works for RTL/LTR: flexbox auto-mirrors in RTL */
        }
        .rating-endpoint-emoji.emoji-before {
            margin-inline-end: 2px;
        }
        .rating-endpoint-emoji.emoji-after {
            margin-inline-start: 2px;
        }

        .rating-number {
            font-size: 1em;
            line-height: 1;
            font-weight: 600;
        }

        .rating-button:hover {
            background: #f0f0f0;
            transform: translateY(-3px);
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }

        .rating-button.selected {
            background: linear-gradient(135deg, #5A7A93 0%, #7B6BA0 100%);
            color: white;
            border-color: #5A7A93;
            transform: scale(1.1);
        }

        .notes-section {
            margin: 30px 0;
        }

        /* NP1: Notes header with privacy selector */
        .notes-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 10px;
            gap: 10px;
            flex-wrap: wrap;
        }

        [dir="rtl"] .notes-header {
            flex-direction: row-reverse;
        }

        .notes-section label {
            display: block;
            font-weight: 600;
            color: #333;
            margin-bottom: 0;
            font-size: 1.1em;
        }

        .notes-section textarea {
            width: 100%;
            min-height: 120px;
            padding: 12px;
            border: 2px solid #e0e0e0;
            border-radius: 8px;
            font-size: 1em;
            resize: vertical;
            box-sizing: border-box;
        }

        .action-buttons {
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
            justify-content: center;
            margin-top: 30px;
        }

        .btn {
            padding: 12px 24px;
            border: none;
            border-radius: 8px;
            font-size: 1em;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            box-sizing: border-box;
        }

        .btn-primary {
            background: linear-gradient(135deg, #5A7A93 0%, #7B6BA0 100%);
            color: white;
        }

        .btn-secondary {
            background: #6c757d;
            color: white;
        }

        .btn-clear {
            background: #dc3545;
            color: white;
        }

        .btn-menu {
            background: #28a745;
            color: white;
        }

        .btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        }

        #messageContainer {
            margin-bottom: 20px;
        }

        .message {
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 10px;
            animation: slideInDown 0.5s ease;
        }

        .message.success {
            background: #d4edda;
            color: #155724;
            border: 1px solid #c3e6cb;
        }

        .message.error {
            background: #f8d7da;
            color: #721c24;
            border: 1px solid #f5c6cb;
        }

        .message.info {
            background: #d1ecf1;
            color: #0c5460;
            border: 1px solid #bee5eb;
        }

        .message.flashy {
            background: linear-gradient(135deg, #5A7A93 0%, #7B6BA0 100%);
            color: white;
            padding: 25px;
            font-size: 1.2em;
            animation: pulse 2s infinite;
        }

        .flashy-content {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 15px;
        }

        .flashy-icon {
            font-size: 2em;
            animation: rotate 2s linear infinite;
        }

        .flashy-text {
            margin: 0;
            font-weight: 600;
        }

        @keyframes slideInDown {
            from {
                opacity: 0;
                transform: translateY(-20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }

        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.02); }
        }

        @keyframes rotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }

        /* Mobile Responsiveness */
        @media (max-width: 768px) {
            .parameters-page {
                padding: 10px;
                padding-top: 4px;
                overflow-x: hidden;
                max-width: 100vw;
                box-sizing: border-box;
            }
            .parameters-card {
                padding: 15px;
                overflow: hidden;
                box-sizing: border-box;
                max-width: 100%;
            }
            .rating-button {
                width: 50px;
                height: 50px;
                font-size: 1.1em;
            }
            .rating-endpoint-emoji {
                font-size: 1.1em;
            }
            .action-buttons {
                flex-direction: column;
                padding: 0;
            }
            .btn {
                width: 100%;
                box-sizing: border-box;
            }
            /* T40: Hide content language selector on mobile - header bar has it */
            .diary-content-lang-selector {
                display: none !important;
            }
            .language-selector-wrapper {
                position: relative;
                top: 0;
                right: 0;
                margin-bottom: 4px;
            }
            /* Nospace2: Compact diary header - no need for 60px gap since language selector is relative on mobile */
            .parameters-header {
                margin-top: 6px !important;
                margin-bottom: 10px !important;
            }
            .parameters-header h1 {
                font-size: 1.8em;
            }
            .date-section {
                margin-bottom: 16px;
            }
            .date-section label {
                margin-bottom: 8px;
            }
            .date-controls {
                margin-bottom: 10px;
            }
            .notes-section textarea {
                width: 100%;
                box-sizing: border-box;
                max-width: 100%;
            }
            .calendar-grid {
                gap: 4px;
            }
            .calendar-day {
                padding: 6px 2px;
                font-size: 0.85em;
            }
            .date-controls {
                gap: 10px;
                flex-wrap: nowrap;
            }
            .calendar-display {
                font-size: 1.1em;
                min-width: 140px;
            }
            .date-nav-btn {
                width: 36px;
                height: 36px;
                flex-shrink: 0;
            }
            .parameter-item {
                padding: 15px;
                overflow: hidden;
            }
            .rating-buttons {
                flex-wrap: wrap;
            }

            /* MS-4/MS-5: Additional mobile overflow containment */
            .calendar-grid {
                max-width: 100% !important;
                overflow: hidden;
            }
            .calendar-day {
                overflow: hidden;
                word-break: break-all;
            }
            .action-buttons {
                flex-wrap: wrap;
                gap: 6px;
            }
            .action-buttons button {
                flex: 1 1 auto;
                min-width: 80px;
                font-size: 13px;
            }
            .notes-section, .diary-card, .form-group {
                max-width: 100% !important;
                overflow: hidden;
            }
        }


  .invite-cta {
            background: linear-gradient(135deg, #5A7A93 0%, #7B6BA0 100%);
            border-radius: 15px;
            padding: 25px;
            margin: 20px 0;
            color: white;
            position: relative;
            animation: slideIn 0.5s ease-out;
            box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
        }

        .cta-content h3 {
            margin: 0 0 10px 0;
            font-size: 1.4em;
            color: white;
        }

        .cta-content p {
            margin: 0 0 20px 0;
            opacity: 0.95;
        }

        .cta-actions {
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
        }

        .cta-button {
            padding: 12px 20px;
            border: none;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s;
            flex: 1;
            min-width: 150px;
        }

        .cta-button.primary {
            background: white;
            color: #5A7A93;
        }

        .cta-button.primary:hover {
            transform: scale(1.05);
            box-shadow: 0 5px 15px rgba(255, 255, 255, 0.3);
        }

        .cta-button.secondary {
            background: rgba(255, 255, 255, 0.2);
            color: white;
            border: 2px solid white;
        }

        .cta-button.secondary:hover {
            background: rgba(255, 255, 255, 0.3);
            transform: scale(1.05);
        }

        .cta-close {
            position: absolute;
            top: 10px;
            right: 10px;
            background: rgba(255, 255, 255, 0.2);
            border: none;
            color: white;
            width: 30px;
            height: 30px;
            border-radius: 50%;
            cursor: pointer;
            font-size: 18px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.2s;
        }

        .cta-close:hover {
            background: rgba(255, 255, 255, 0.4);
            transform: scale(1.1);
        }

        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateY(-20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @media (max-width: 768px) {
            .cta-actions {
                flex-direction: column;
            }

            .cta-button {
                width: 100%;
            }
        }

        [dir="rtl"] .cta-close {
            right: auto;
            left: 10px;
        }

        /* ===================== A51 rev 2: Diary rating-row symmetry (additive, presentation-only) ================
           The 1-4 boxes drifted from row to row because an endpoint anchor emoji that does not render on a device
           left a zero-width slot, and the label/info/privacy/lock cluster aligned unevenly. REV 2 fixes two defects
           found in self-review: (a) every rule is now scoped to #parametersContainer (the diary) so it cannot reach
           the home dashboard's own .parameter-name card; (b) the name may shrink and wrap (flex: 0 1 auto; min-width
           0) so a longer label — Hebrew/Russian — can never overflow its row. No markup or logic changed. */
        /* 1. Equal reserved width for BOTH endpoint anchors -> boxes 1-4 share one band and line up down the column
              even when a glyph is missing. The #id scope also guarantees these win over the base rules. */
        #parametersContainer .rating-endpoint-emoji { min-width: 34px; justify-content: center; text-align: center; }
        /* 2. Keep the four boxes on one line (they fit from 320px up) so the grid never breaks. */
        #parametersContainer .rating-buttons { flex-wrap: nowrap; }
        @media (max-width: 768px) { #parametersContainer .rating-buttons { flex-wrap: nowrap; } }
        /* 3. Steady the header cluster: name + info on line 1, description on its own line, privacy pinned to the
              trailing edge. The name may shrink/wrap so it never overflows a narrow row. */
        #parametersContainer .parameter-info { flex: 1 1 auto; flex-flow: row wrap; align-items: center; column-gap: 6px; min-width: 0; }
        #parametersContainer .parameter-name { flex: 0 1 auto; min-width: 0; }
        #parametersContainer .tooltip-icon { flex: 0 0 auto; }
        #parametersContainer .parameter-description { flex: 1 1 100%; margin-top: 2px; }
        #parametersContainer .privacy-selector { margin-inline-start: auto; flex: 0 0 auto; }
        /* 4. Small-screen fit: tighten the anchor slot / gap so the single line still fits down to 320px. */
        @media (max-width: 480px) { #parametersContainer .rating-endpoint-emoji { min-width: 26px; } #parametersContainer .rating-buttons { gap: 4px; } }
        @media (max-width: 360px) {
            /* On the narrowest phones, let the four boxes flex to share the row rather than keep a fixed width —
               they stay equal (so still symmetric) and can never overflow into a horizontal scroll (A51 rev 3). */
            #parametersContainer .rating-endpoint-emoji { min-width: 18px; }
            #parametersContainer .rating-buttons { gap: 3px; }
            #parametersContainer .rating-button { width: auto; flex: 1 1 0; min-width: 0; max-width: 52px; }
        }
        /* 5. The guided check-in scrollIntoView()s the next question on phones; keep the whole item clear of the
              sticky header (the page already sets 84px on fields). */
        @media (max-width: 768px) { #parametersContainer .parameter-item { scroll-margin-top: 104px; } }
        /* ===================== END A51 rev 2 diary symmetry ===================== */



    `;
    document.head.appendChild(style);
}

// Calendar functions - FIXED: Removed async
// Calendar functions - FIXED: Removed async and preserves green dots
function updateCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    const currentMonthYear = document.getElementById('currentMonthYear');

    if (!calendarGrid || !currentMonthYear) return;

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    // Update month/year display with translation
    const monthKey = `month.${['january', 'february', 'march', 'april', 'may', 'june',
                               'july', 'august', 'september', 'october', 'november', 'december'][month]}`;
    currentMonthYear.textContent = `${pt(monthKey)} ${year}`;

    // Clear calendar
    calendarGrid.innerHTML = '';

    // Add day headers with translations
    const dayHeaders = [
        {key: 'common.sunday', fallback: 'Sun'},
        {key: 'common.monday', fallback: 'Mon'},
        {key: 'common.tuesday', fallback: 'Tue'},
        {key: 'common.wednesday', fallback: 'Wed'},
        {key: 'common.thursday', fallback: 'Thu'},
        {key: 'common.friday', fallback: 'Fri'},
        {key: 'common.saturday', fallback: 'Sat'}
    ];
    dayHeaders.forEach(day => {
        const header = document.createElement('div');
        header.className = 'calendar-header';
        header.textContent = pt(day.key) || day.fallback;
        header.style.fontWeight = 'bold';
        header.style.fontSize = '0.9em';
        calendarGrid.appendChild(header);
    });

    // Add empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
        const emptyCell = document.createElement('div');
        calendarGrid.appendChild(emptyCell);
    }

    // Get today's date for comparison (normalized to start of day)
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Add days of the month
    const selectedDateStr = formatDate(currentDate);

    for (let day = 1; day <= daysInMonth; day++) {
        const dayCell = document.createElement('div');
        dayCell.className = 'calendar-day';

        const cellDate = new Date(year, month, day);
        const cellDateStr = formatDate(cellDate);

        // Check if this is a future date
        const isFutureDate = cellDate > today;

        // Don't render future days at all - only show days up to current day
        if (isFutureDate) {
            // Add empty placeholder to maintain grid layout
            const emptyCell = document.createElement('div');
            calendarGrid.appendChild(emptyCell);
            continue;
        }

        dayCell.textContent = day;

        // Add data-date attribute for targeting
        dayCell.setAttribute('data-date', cellDateStr);

        // Check if this date has saved data and add green dot
            if (datesWithData.has(cellDateStr)) {
                dayCell.style.position = 'relative';
                const dot = document.createElement('span');
                dot.className = 'data-indicator';
                dot.textContent = '●';
                dot.style.cssText = 'color: #10b981; font-size: 8px; position: absolute; bottom: 2px; left: 50%; transform: translateX(-50%);';
                dayCell.appendChild(dot);
            }

            if (cellDateStr === formatDate(today)) {
                dayCell.classList.add('today');
                dayCell.title = pt('parameters.today_label');
            }

            if (cellDateStr === selectedDateStr) {
                dayCell.classList.add('selected');
            }

            // Add click handler for past/present dates
            dayCell.onclick = () => selectDate(cellDate);

        calendarGrid.appendChild(dayCell);
    }

    // Check for saved data for current month (only for past dates)
    checkMonthData(year, month);
}


// Check for saved data in current month
// Check for saved data in current month - FIXED to only show dots for actual saved data
async function checkMonthData(year, month) {
    // Get today's date for comparison (normalized)
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Clear all existing dots first
    document.querySelectorAll('.calendar-day .data-indicator').forEach(dot => dot.remove());

    // Clear the local storage cache to force fresh check
    datesWithData.clear();

    try {
        // Get all saved dates for this user from the server
        const response = await fetch('/api/parameters/dates');
        if (response.ok) {
            const result = await response.json();
            if (result.dates && Array.isArray(result.dates)) {
                // Update our local set with actual saved dates
                datesWithData = new Set(result.dates);
                localStorage.setItem('savedParameterDates', JSON.stringify([...datesWithData]));

                // Add dots only to dates that actually have data
                result.dates.forEach(dateStr => {
                    const dayElement = document.querySelector(`.calendar-day[data-date="${dateStr}"]`);
                    if (dayElement && !dayElement.querySelector('.data-indicator')) {
                        // Check if this is not a future date
                        // F21 (dormant bug): new Date('YYYY-MM-DD') is UTC midnight = 02:00/03:00 in Israel, which is
                        // "after" local midnight, so TODAY's dot vanished east of UTC. Compare the date strings instead.
                        if (dateStr <= formatDate(today)) {
                            dayElement.style.position = 'relative';
                            const dot = document.createElement('span');
                            dot.className = 'data-indicator';
                            dot.textContent = '●';
                            dot.style.cssText = 'color: #10b981; font-size: 8px; position: absolute; bottom: 2px; left: 50%; transform: translateX(-50%);';
                            dayElement.appendChild(dot);
                        }
                    }
                });
            }
        }
    } catch (error) {
        console.error('Error checking month data:', error);
        // On error, just don't show any dots rather than showing incorrect ones
        datesWithData.clear();
    }
}


// Check if a specific date has saved data and add green dot
async function checkDateForData(dateStr, dayElement) {
    try {
        const response = await fetch(`/api/parameters?date=${dateStr}`);
        if (response.ok) {
            const result = await response.json();
            if (result.success && result.data) {
                // Add green dot
                if (!dayElement.querySelector('.data-indicator')) {
                    const dot = document.createElement('span');
                    dot.className = 'data-indicator';
                    dot.textContent = '●';
                    dot.style.cssText = 'color: #10b981; font-size: 8px; position: absolute; bottom: 2px; left: 50%; transform: translateX(-50%);';
                    dayElement.style.position = 'relative';
                    dayElement.appendChild(dot);
                }
            }
        }
    } catch (error) {
        // Silently ignore errors
    }
}




// Debounce utility to prevent excessive API calls
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Loading flag to prevent concurrent API calls
let isLoadingDates = false;




// Fetch all dates with saved parameters from backend
// FIND THIS:
async function fetchAllParameterDates() {
    // Prevent concurrent calls
    if (isLoadingDates) {
        console.log('Already loading dates, skipping...');
        return;
    }

    isLoadingDates = true;
    try {
        const response = await fetch('/api/parameters/dates');
        const result = await response.json();

        if (result.success && result.dates) {
            // Clear and rebuild the datesWithData set
            datesWithData.clear();
            result.dates.forEach(date => datesWithData.add(date));

            // Save to localStorage for offline access
            localStorage.setItem('savedParameterDates', JSON.stringify(result.dates));

            // Update all calendar days with green dots
            result.dates.forEach(dateStr => {
                const dayElement = document.querySelector(`.calendar-day[data-date="${dateStr}"]`);
                if (dayElement && !dayElement.querySelector('.data-indicator')) {
                    dayElement.style.position = 'relative';
                    const dot = document.createElement('span');
                    dot.className = 'data-indicator';
                    dot.textContent = '●';
                    dot.style.cssText = 'color: #10b981; font-size: 8px; position: absolute; bottom: 2px; left: 50%; transform: translateX(-50%);';
                    dayElement.appendChild(dot);
                }
            });
        }
   } catch (error) {
        console.error('Error fetching parameter dates:', error);
        // Fall back to localStorage if API fails
        const stored = localStorage.getItem('savedParameterDates');
        if (stored) {
            try {
                const dates = JSON.parse(stored);
                datesWithData.clear();
                dates.forEach(date => datesWithData.add(date));
            } catch (e) {
                console.error('Error parsing stored dates:', e);
            }
        }
    } finally {
        // Always reset loading flag
        isLoadingDates = false;
    }
}


// Function to handle following from parameters view with trigger option
function followFromParameters(userId, username) {
    // Create modal for follow with trigger option
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;

    modal.innerHTML = `
        <div class="modal-content" style="
            background: white;
            padding: 2rem;
            border-radius: 12px;
            max-width: 400px;
            width: 90%;
            box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        ">
            <h3 style="margin-top: 0;">${pt('params.follow_title') ? pt('params.follow_title').replace('{username}', username) : "Follow " + username + "'s Parameters"}</h3>

            <div style="margin: 1.5rem 0;">
                <label style="
                    display: flex;
                    align-items: center;
                    padding: 0.75rem;
                    background: #f8f9fa;
                    border-radius: 8px;
                    cursor: pointer;
                ">
                    <input type="checkbox" id="followTrigger" style="
                        width: 20px;
                        height: 20px;
                        margin-inline-end: 0.75rem;
                        cursor: pointer;
                    " checked>
                    <div>
                        <div style="font-weight: 500;">${pt('params.get_alerts') || 'Get parameter alerts'}</div>
                        <div style="font-size: 0.875rem; color: #666; margin-top: 0.25rem;">
                            ${pt('params.alerts_desc') || 'Receive notifications when their parameters trigger'}
                        </div>
                    </div>
                </label>
            </div>

            <div style="margin: 1.5rem 0;">
                <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">
                    ${pt('params.add_note') || 'Add a note (optional):'}
                </label>
                <textarea id="followNote" style="
                    width: 100%;
                    min-height: 80px;
                    padding: 0.75rem;
                    border: 1px solid #ddd;
                    border-radius: 8px;
                    font-size: 14px;
                    resize: vertical;
                " placeholder="${pt('params.follow_placeholder') || "Let them know why you're following..."}"></textarea>
            </div>

            <div style="display: flex; gap: 1rem; justify-content: flex-end;">
                <button class="btn-secondary" onclick="this.closest('.modal-overlay').remove()">
                    ${pt('params.cancel_btn') || 'Cancel'}
                </button>
                <button class="btn-primary" onclick="confirmFollowWithParameters(${userId}, '${_psJsArg(username)}')">
                    ${pt('params.follow_btn') || 'Follow'}
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Close on background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

async function confirmFollowWithParameters(userId, username) {
    const trigger = document.getElementById('followTrigger')?.checked || false;
    const note = document.getElementById('followNote')?.value || '';

    try {
        const response = await fetch(`/api/follow/${userId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                note: note,
                trigger: trigger
            }),
            credentials: 'include'
        });

        if (response.ok) {
            document.querySelector('.modal-overlay')?.remove();

            // Show success notification
            if (window.showNotification) {
                const message = trigger
                    ? (pt('params.following_with_alerts') || 'Following {username} with parameter alerts enabled').replace('{username}', username)
                    : (pt('params.following_user') || 'Following {username}').replace('{username}', username);
                window.showNotification(message, 'success');
            } else {
                window.showNotification((pt('params.successfully_followed') || 'Successfully followed {username}').replace('{username}', username), 'success');
            }

            // Refresh following list if available
            if (typeof loadFollowing === 'function') {
                loadFollowing();
            }
        } else {
            throw new Error(pt('params.follow_failed') || 'Failed to follow user');
        }
    } catch (error) {
        console.error('Error following user:', error);
        window.showNotification(pt('params.follow_failed') || 'Failed to follow user', 'error');
    }
}



// Load indicators for visible month after a delay
function loadMonthIndicators() {
    // Only check for saved data after user action, not automatically
    const calendarDays = document.querySelectorAll('.calendar-day[data-date]');
    calendarDays.forEach(dayElement => {
        const dateStr = dayElement.getAttribute('data-date');
        if (dateStr) {
            // Check this specific date
            checkDateForData(dateStr, dayElement);
        }
    });
}

function selectDate(date) {
    currentDate = date;
    updateCalendar();

    // Refresh saved dates when changing dates
     if (typeof fetchAllParameterDates === 'function') {
        fetchAllParameterDates();
    }

    // Clear current ratings when changing date
    selectedRatings = {};
    document.querySelectorAll('.rating-button').forEach(btn => {
        btn.classList.remove('selected');
    });
    // Clear notes field when changing date
    const notesInput = document.getElementById('notesInput');
    if (notesInput) {
        notesInput.value = '';
    }
    // FD-2: Auto-load saved data for selected date
    if (typeof loadParameters === 'function') {
        loadParameters(false);
    }
}

function previousMonth() {
    // A21 (dormant-bug fix): pin to day 1 before shifting the month. Without this, on the
    // 29th–31st, setMonth() rolls over a shorter target month (e.g. "Feb 31" → Mar 3), silently
    // skipping the month the user asked for.
    currentDate.setDate(1);
    currentDate.setMonth(currentDate.getMonth() - 1);
    // F21 (dormant bug): changing month moved the SAVE date to the 1st while the form still showed the
    // previous day's ratings, so Save wrote them onto the 1st. Select the new date properly (today when the
    // month is the current one); selectDate() clears the form, loads that day and refreshes the dots.
    _f21SelectAfterMonthChange();
}

function nextMonth() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Calculate what the next month would be
    const nextMonthDate = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + 1,
        1
    );
    nextMonthDate.setHours(0, 0, 0, 0);

    // Don't allow going past current month
    if (nextMonthDate > today) {
        showMessage(pt('params.future_month') || 'Cannot view future months', 'error', 2000);
        return;
    }

    // A21 (dormant-bug fix): pin to day 1 before shifting the month (see previousMonth) so a
    // day 29–31 current date can't roll past a shorter target month and skip it.
    currentDate.setDate(1);
    currentDate.setMonth(currentDate.getMonth() + 1);
    _f21SelectAfterMonthChange();   // F21: see previousMonth()
}

// F21: shared by previousMonth/nextMonth.
function _f21SelectAfterMonthChange() {
    const t = new Date();
    if (currentDate.getFullYear() === t.getFullYear() && currentDate.getMonth() === t.getMonth()) {
        currentDate = t;
    }
    selectDate(new Date(currentDate));
}

// Rating selection
function selectRating(categoryId, value) {
    selectedRatings[categoryId] = value;

    // Update UI
    const buttons = document.querySelectorAll(`#${categoryId}-buttons .rating-button`);
    buttons.forEach(btn => {
        // A21 (dormant-bug fix): coerce `value` too, so a rating that arrives from the API as a
        // string ("3") still matches its button (parseInt(dataset.value) === parseInt(value)).
        if (parseInt(btn.dataset.value) === parseInt(value)) {
            btn.classList.add('selected');
        } else {
            btn.classList.remove('selected');
        }
    });
}

async function saveParameters() {
    const notes = document.getElementById('notesInput')?.value || '';
    const dateStr = formatDate(currentDate);

    // Save state before submitting
    saveParameterState(dateStr);

    // Validate that at least one rating is selected
    // F21 (dormant bug): after opening an empty day selectedRatings holds {mood: 0, ...} (server zeros), so the
    // old keys-length test passed and an EMPTY entry was saved. A rating counts only if it is 1-4.
    if (!Object.values(selectedRatings).some(v => Number(v) >= 1 && Number(v) <= 4)) {
        window.showMessage(pt('error.saving') + ': ' + (pt('params.select_rating') || 'Please select at least one rating'), 'error');
        return;
    }

    const data = {
        date: dateStr,
        mood: selectedRatings.mood || null,
        energy: selectedRatings.energy || null,
        sleep_quality: selectedRatings.sleep_quality || null,
        physical_activity: selectedRatings.physical_activity || null,
        // T8: Convert anxiety from display value back to storage value
        anxiety: window.anxietyToStorage ? window.anxietyToStorage(selectedRatings.anxiety) : (selectedRatings.anxiety || null),
        social_belonging: selectedRatings.social_belonging || null,
        notes: notes
    };

    // B7 FIX: Only send privacy fields if they were loaded from the server.
    // Without this guard, if auto-load hasn't completed (network delay / error),
    // the initialization defaults ('private') overwrite backend carry-forward values.
    // T40 dropdown-change auto-apply is the primary privacy save path regardless.
    if (window._privacyLoadedFromServer) {
        data.mood_privacy = window.selectedPrivacy.mood || 'private';
        data.energy_privacy = window.selectedPrivacy.energy || 'private';
        data.sleep_quality_privacy = window.selectedPrivacy.sleep_quality || 'private';
        data.physical_activity_privacy = window.selectedPrivacy.physical_activity || 'private';
        data.anxiety_privacy = window.selectedPrivacy.anxiety || 'private';
        data.social_belonging_privacy = window.selectedPrivacy.social_belonging || 'private';
        data.notes_privacy = window.selectedPrivacy.notes || 'private';  // NP1
    }

    try {
        const response = await fetch('/api/parameters', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (result.success) {
            window.showMessage(getRandomPositiveMessage(), 'success', 5000, true);

            // B140 (A12): offer the daily gift box (self-contained module in parameters.html).
            // Eligibility (report complete + once-per-day) is enforced by the module + backend.
            if (window.TSGiftBox && typeof window.TSGiftBox.onReportSaved === 'function') {
                window.TSGiftBox.onReportSaved(dateStr);
            }

            // A26 (item 2): after the FIRST check-in only, offer the 19:00 email reminder.
            // All eligibility guards live inside the module (see bottom of this file).
            if (window.TSDiaryReminder && typeof window.TSDiaryReminder.onCheckinSaved === 'function') {
                window.TSDiaryReminder.onCheckinSaved();
            }

            // F21: the diary page's F21 block (parameters.html, #ts-f21-diary) forgets the unsaved-note draft.
            try { if (window.TSF21Diary && typeof window.TSF21Diary.onSaved === 'function') window.TSF21Diary.onSaved(dateStr, notes); } catch (_) {}   // rev 3: + notes

             // Show invite CTA after successful save
            showInviteCTA();

            // G9: Check AI config before showing diary AI features
            console.log('[AI] Save completed for dateStr=' + dateStr + ', checking AI config');
            loadPostSaveAI();

            // Add this date to our tracking set
            datesWithData.add(dateStr)
            localStorage.setItem('savedParameterDates', JSON.stringify([...datesWithData]));

            // Add green dot to current date
            const currentDayElement = document.querySelector(`.calendar-day[data-date="${dateStr}"]`);
            if (currentDayElement && !currentDayElement.querySelector('.data-indicator')) {
                currentDayElement.style.position = 'relative';
                const dot = document.createElement('span');
                dot.className = 'data-indicator';
                dot.textContent = '●';
                dot.style.cssText = 'color: #10b981; font-size: 8px; position: absolute; bottom: 2px; left: 50%; transform: translateX(-50%);';
                currentDayElement.appendChild(dot);
            }
            
            // P305 v1901 EMOJI FIX: Restore emojis after save completes
            setTimeout(() => {
                if (typeof restoreParameterEmojis === 'function') {
                    restoreParameterEmojis();
                }
            }, 200);
        } else {
            // F21: the server sends {error: ...} (e.g. "Notes too long"), not {message}; show it instead of "Unknown error".
            window.showMessage(pt('error.saving') + ': ' + (result.message || result.error || 'Unknown error'), 'error');
        }
    } catch (error) {
        console.error('Save error:', error);
        // F21: a dropped connection said "Error saving: Failed to fetch" / "Load failed". Say what happened in
        // the member's language instead (text lives in parameters.html #ts-f21-diary); other errors unchanged.
        if (window.TSF21Diary && window.TSF21Diary.isNetworkError && window.TSF21Diary.isNetworkError(error)) {
            window.showMessage(window.TSF21Diary.offlineText(), 'error', 9000);
        } else {
        window.showMessage(pt('error.saving') + ': ' + error.message, 'error');
        }
    }
}





async function loadParameters(showMsg = true) {
    const dateStr = formatDate(currentDate);

    try {
        const response = await fetch(`/api/parameters?date=${dateStr}`);

        if (!response.ok) {
            // Try to restore from session storage if API fails
            const stored = sessionStorage.getItem(`parameters_${dateStr}`);
            if (stored) {
                const state = JSON.parse(stored);
                restoreParameterState(state);
                if (showMsg) {
                    window.showMessage(pt('params.restored_cache') || 'Restored from session cache', 'info');
                }
                return;
            }

            if (showMsg && response.status === 404) {
                window.showMessage(pt('parameters.no_saved'), 'info');
            }
            return;
        }

        const result = await response.json();
        // F21 (dormant bug): on a slow connection, tapping day 10 then day 11 could let day 10's late reply
        // fill the form while day 11 is selected, and Save then wrote day 10's values onto day 11.
        if (dateStr !== formatDate(currentDate)) return;

     if (result.success && result.data) {
            // Load ratings
            selectedRatings = result.data.parameters || {};

            // T9b FIX: Check hasRealData BEFORE anxiety display conversion.
            // anxietyToDisplay(0) returns 5 in calm mode, which makes blank days
            // appear to have data, triggering a privacy reset to 'private'.
            // selectedRatings is a reference to result.data.parameters, so mutating
            // one mutates both — the check must happen on the raw API values.
            const hasRealData = result.data.parameters && 
                Object.values(result.data.parameters).some(v => v && v > 0);

            // T8: Convert anxiety from storage value to display value
            if (selectedRatings.anxiety != null && window.anxietyToDisplay) {
                selectedRatings.anxiety = window.anxietyToDisplay(selectedRatings.anxiety);
            }

            // Update UI
            Object.keys(selectedRatings).forEach(categoryId => {
                selectRating(categoryId, selectedRatings[categoryId]);
            });

            // OPT-PRIVACY: Only overwrite privacy settings if the day has actual saved data.
            // When navigating from a filled day to an empty day, this preserves the
            // filled day's privacy settings instead of resetting everything to 'private'.
            if (hasRealData) {
                // Load privacy settings for each parameter
                ['mood', 'energy', 'sleep_quality', 'physical_activity', 'anxiety', 'social_belonging'].forEach(param => {
                    const privacyKey = `${param}_privacy`;
                    // Check both direct property and nested in data - FIXED to load from correct location
                    const privacyValue = result.data[privacyKey] || result.data[param + '_privacy'] || 'private';

                    window.selectedPrivacy[param] = privacyValue;

                    // Update the dropdown
                    const selector = document.querySelector(`select[data-category="${param}"]`);
                    if (selector) {
                        selector.value = privacyValue;
                    }
                });
                // NP1: Load notes privacy
                const notesPrivacyValue = result.data.notes_privacy || 'private';
                window.selectedPrivacy.notes = notesPrivacyValue;
                const notesPrivacySel = document.getElementById('notesPrivacySelect');
                if (notesPrivacySel) notesPrivacySel.value = notesPrivacyValue;
                window._privacyLoadedFromServer = true;  // B7
            }
            // else: OPT-PRIVACY: Keep current window.selectedPrivacy and dropdown values unchanged

            // Load notes
            const notesInput = document.getElementById('notesInput');
            if (notesInput && result.data.notes) {
                notesInput.value = result.data.notes;
            }

          // Save to session storage for persistence
          // OPT-PRIVACY: Use window.selectedPrivacy which holds either loaded or carried-over values
          const state = {
    ...selectedRatings,
    mood_privacy: window.selectedPrivacy.mood || 'private',
    energy_privacy: window.selectedPrivacy.energy || 'private',
    sleep_quality_privacy: window.selectedPrivacy.sleep_quality || 'private',
    physical_activity_privacy: window.selectedPrivacy.physical_activity || 'private',
    anxiety_privacy: window.selectedPrivacy.anxiety || 'private',
    // A12-AUDIT: was omitted here (present in saveParameterState + read by restoreParameterState),
    // so social_belonging's privacy was silently dropped on session-cache restore. Additive fix.
    social_belonging_privacy: window.selectedPrivacy.social_belonging || 'private',
    notes_privacy: window.selectedPrivacy.notes || 'private',  // NP1
    notes: result.data.notes || ''
};
sessionStorage.setItem(`parameters_${dateStr}`, JSON.stringify(state));

            // F21 (dormant bug): the server answers an EMPTY day with success + all zeros, so merely opening
            // an empty past day used to give it a green "saved" dot. Only days with real data are marked now.
            if (hasRealData) {
            // Add this date to our tracking set
            datesWithData.add(dateStr);
            localStorage.setItem('savedParameterDates', JSON.stringify([...datesWithData]));
            }

            // Mark current date as having data
            const currentDayElement = document.querySelector(`.calendar-day[data-date="${dateStr}"]`);
            if (hasRealData && currentDayElement && !currentDayElement.querySelector('.data-indicator')) {
                currentDayElement.style.position = 'relative';
                const dot = document.createElement('span');
                dot.className = 'data-indicator';
                dot.textContent = '●';
                dot.style.cssText = 'color: #10b981; font-size: 8px; position: absolute; bottom: 2px; left: 50%; transform: translateX(-50%);';
                currentDayElement.appendChild(dot);
            }

            if (showMsg) {
                window.showMessage(pt('parameters.loaded') + ' ' + dateStr, 'success');
            }
        }
    } catch (error) {
        console.error('Load error:', error);

        // Try to restore from session storage on error
        const stored = sessionStorage.getItem(`parameters_${dateStr}`);
        if (stored) {
            const state = JSON.parse(stored);
            restoreParameterState(state);
            if (showMsg) {
                window.showMessage(pt('params.restored_cache') || 'Restored from session cache', 'info');
            }
            return;
        }

        if (showMsg) {
            window.showMessage(pt('error.loading') + ': ' + error.message, 'error');
        }
    }
}






// Clear parameters
function clearParameters() {
    selectedRatings = {};
    document.querySelectorAll('.rating-button').forEach(btn => {
        btn.classList.remove('selected');
    });

    const notesInput = document.getElementById('notesInput');
    if (notesInput) {
        notesInput.value = '';
    }

    // NP1: Keep notes privacy on clear (same as other parameters)
    // Don't reset notes_privacy - user's preference should persist

    window.showMessage(pt('parameters.cleared'), 'info');
}

// Navigate to main menu - FIXED
function goToHome() {
    // Navigate to home view in the same page
    if (typeof showView === 'function') {
        showView('home');
    } else {
        window.location.href = '/#home';
    }
}


// Apply emojis to privacy dropdowns
function applyEmojisToPrivacySelectors() {
    document.querySelectorAll('.privacy-select').forEach(selector => {
        const currentValue = selector.value;

        selector.querySelectorAll('option').forEach(option => {
            const value = option.value;
            let text = option.textContent;

            // Remove any existing emojis
            text = text.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{200D}\u{FE0F}\u{FE0E}]/ug, '').trim();

            // Add single emoji
            const emoji = CIRCLE_EMOJIS[value] || '';
            option.textContent = emoji ? emoji + ' ' + text : text;
        });

        selector.value = currentValue;
    });
}


// Update translations dynamically
function updateTranslations() {
    if (!window.i18n) return;

    // Re-add translations in case language changed
    addParameterTranslations();

    // Update all translatable elements
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (key) {
            // For option elements, preserve emoji prefix
            if (element.tagName === 'OPTION') {
                const currentText = element.textContent;
                const emojiMatch = currentText.match(/^([\u{1F300}-\u{1F9FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}])\s*/u);
                const emoji = emojiMatch ? emojiMatch[0] : '';
                element.textContent = emoji + pt(key);
            } else {
                element.textContent = pt(key);
            }
        }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        if (key) {
            element.placeholder = pt(key);
        }
    });

    // Update calendar to reflect new language
    updateCalendar();
    
    // P305 v1901 EMOJI FIX: Restore emojis after translation update
    setTimeout(() => {
        if (typeof restoreParameterEmojis === 'function') {
            restoreParameterEmojis();
        }
    }, 50);
}

// Get random positive message
function getRandomPositiveMessage() {
    // A92: calmer, warmer save confirmations (was hype copy: "Amazing work! ... superpower 🦸").
    const messages = {
        'en': [
            "Saved. Thank you for checking in with yourself today.",
            "Saved. A few quiet moments of noticing, and you're done.",
            "Saved. Each entry helps you see your patterns a little more clearly.",
            "Saved. Small, steady check-ins are what make the picture clear.",
            "Saved. Well done for making time for yourself today."
        ],
        'he': [
            "נשמר. תודה שהקדשת רגע לעצמך היום.",
            "נשמר. כמה רגעים של הקשבה לעצמך, וזהו.",
            "נשמר. כל רישום עוזר לראות את הדפוסים שלך קצת יותר בבירור.",
            "נשמר. צ׳ק-אינים קטנים וקבועים הם מה שיוצר תמונה ברורה.",
            "נשמר. יפה שמצאת זמן לעצמך היום."
        ],
        'ar': [
            "تم الحفظ. شكرًا لأنك منحت نفسك لحظة اليوم.",
            "تم الحفظ. لحظات قليلة من الإنصات لنفسك، وانتهيت.",
            "تم الحفظ. كل تسجيل يساعدك على رؤية أنماطك بوضوح أكبر.",
            "تم الحفظ. التسجيلات الصغيرة المنتظمة هي ما يجعل الصورة واضحة.",
            "تم الحفظ. جميل أنك خصصت وقتًا لنفسك اليوم."
        ],
        'ru': [
            "Сохранено. Спасибо, что уделили себе минуту сегодня.",
            "Сохранено. Несколько спокойных минут внимания к себе, и готово.",
            "Сохранено. Каждая запись помогает чуть яснее видеть свои закономерности.",
            "Сохранено. Небольшие регулярные отметки складываются в ясную картину.",
            "Сохранено. Хорошо, что вы нашли время для себя сегодня."
        ]
    };

    const lang = window.i18n?.getCurrentLanguage?.() || 'en';
    const langMessages = messages[lang] || messages['en'];
    return langMessages[Math.floor(Math.random() * langMessages.length)];
}



function showInviteCTA() {
    // Check if CTA already exists to avoid duplicates
    if (document.getElementById('inviteCTA')) {
        return;
    }

    const messageContainer = document.getElementById('messageContainer');
    const calendarSection = document.querySelector('.date-section');

    if (!messageContainer || !calendarSection) {
        console.warn('Cannot show invite CTA - containers not found');
        return;
    }

    // Create CTA div
    const ctaDiv = document.createElement('div');
    ctaDiv.id = 'inviteCTA';
    ctaDiv.className = 'invite-cta';

    // Get current user's username for shareable link
    fetch('/api/auth/session')
        .then(response => response.json())
        .then(data => {
            const username = data.user?.username || 'user';
            const inviteLink = `${window.location.origin}/invite/${encodeURIComponent(username)}`;

            ctaDiv.innerHTML = `
                <div class="cta-content">
                    <h3 data-i18n="invite.cta_title">🎉 Great job tracking your wellness!</h3>
                    <p data-i18n="invite.cta_subtitle">Share your journey with others:</p>

                    <div class="cta-actions">
                        <button class="cta-button primary" onclick="copyInviteLink('${_psJsArg(inviteLink)}')">
                            <span data-i18n="invite.copy_link">📋 Copy Your Invite Link</span>
                        </button>
                        <button class="cta-button secondary" onclick="showInviteTab()">
                            <span data-i18n="invite.invite_friends">👥 Invite Friends</span>
                        </button>
                        <button class="cta-button secondary" onclick="findPeopleToFollow()">
                            <span data-i18n="invite.find_people">🔍 Find People to Follow</span>
                        </button>
                    </div>

                    <button class="cta-close" onclick="closeInviteCTA()">✕</button>
                </div>
            `;

            // Insert before calendar
            calendarSection.parentNode.insertBefore(ctaDiv, calendarSection);

            // P305 v1901 EMOJI FIX: Apply translations ONLY to the CTA element, not globally
            // This prevents the global applyLanguage from clearing emojis
            ctaDiv.querySelectorAll('[data-i18n]').forEach(element => {
                const key = element.getAttribute('data-i18n');
                if (key && window.i18n && window.i18n.translate) {
                    element.textContent = window.i18n.translate(key);
                }
            });
            
            // P305 v1901 EMOJI FIX: Restore emojis after CTA insertion as extra safeguard
            setTimeout(() => {
                if (typeof restoreParameterEmojis === 'function') {
                    restoreParameterEmojis();
                }
            }, 100);

            // Auto-hide after 15 seconds
            setTimeout(() => {
                closeInviteCTA();
            }, 15000);
        })
        .catch(error => {
            console.error('Error fetching user info for CTA:', error);
        });
}

function copyInviteLink(link) {
    navigator.clipboard.writeText(link).then(() => {
        window.showMessage(pt('invite.link_copied') || 'Invite link copied to clipboard! 📋', 'success', 3000);
    }).catch(err => {
        console.error('Failed to copy:', err);
        // Fallback: show the link
        prompt('Copy this link:', link);
    });
}

function closeInviteCTA() {
    const cta = document.getElementById('inviteCTA');
    if (cta) {
        cta.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => cta.remove(), 300);
    }
}

function showInviteTab() {
    // Redirect to main page with invite view selected
    if (typeof showView === 'function') {
        showView('invite');
    } else {
        window.location.href = '/?view=invite';
    }
}

function findPeopleToFollow() {
    // V2: Navigate to Connections view with Recommended tab
    if (typeof showView === 'function') {
        showView('connections');
        // Switch to Recommended tab after view loads
        setTimeout(() => {
            if (typeof switchConnectionTab === 'function') {
                switchConnectionTab('recommended');
            }
        }, 100);
    } else {
        window.location.href = '/?view=connections';
    }
}


// Listen for language changes and reapply emojis
// P305 v1901 EMOJI FIX: Listen for language changes and restore emojis
window.addEventListener('languageChanged', () => {
    setTimeout(applyEmojisToPrivacySelectors, 50);
    setTimeout(() => {
        if (typeof restoreParameterEmojis === 'function') {
            restoreParameterEmojis();
        }
    }, 100);
});

// Initialize on DOM ready (with safety checks)
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        if (document.getElementById('parametersContainer') && !window.parametersInitialized) {
            window.parametersInitialized = true;
            initializeParameters();
        }
    });
} else {
    if (document.getElementById('parametersContainer') && !window.parametersInitialized) {
        window.parametersInitialized = true;
        initializeParameters();
    }
}

// Export functions for global access
window.initializeParameters = initializeParameters;
window.updateTranslations = updateTranslations;
window.previousMonth = previousMonth;
window.nextMonth = nextMonth;
window.saveParameters = saveParameters;
window.loadParameters = loadParameters;
window.clearParameters = clearParameters;
window.selectRating = selectRating;
window.goToHome = goToHome;
window.updatePrivacy = updatePrivacy;
window.fetchAllParameterDates = fetchAllParameterDates;
window.showInviteCTA = showInviteCTA;
window.copyInviteLink = copyInviteLink;
window.closeInviteCTA = closeInviteCTA;
window.showInviteTab = showInviteTab;
window.findPeopleToFollow = findPeopleToFollow;
window.applyEmojisToPrivacySelectors = applyEmojisToPrivacySelectors;
window.loadAIReflectionPrompt = loadAIReflectionPrompt;
window.saveReflectionResponse = saveReflectionResponse;


// =====================
// K3: AI Reflection Prompt — Diary Page
// =====================

async function loadAIReflectionPrompt() {
    const box = document.getElementById('aiReflectionBox');
    const textEl = document.getElementById('aiReflectionPromptText');
    const badgeEl = document.getElementById('aiReflectionBadge');
    if (!box || !textEl) return;

    const lang = localStorage.getItem('selectedLanguage') || 'en';

    // K6: Set all UI text from translations BEFORE showing the box
    var titleEl = document.getElementById('aiReflectionTitle');
    if (titleEl) titleEl.textContent = pt('ai.reflection_title') || 'Reflection Prompt';
    var responseEl = document.getElementById('aiReflectionResponse');
    if (responseEl) {
        responseEl.value = '';
        responseEl.readOnly = false;
        responseEl.style.borderColor = 'rgba(102, 126, 234, 0.25)';
        responseEl.style.background = 'rgba(255,255,255,0.7)';
        responseEl.placeholder = pt('ai.reflection_placeholder') || 'Write your reflection here...';
    }
    var saveBtn = document.getElementById('aiReflectionSaveBtn');
    if (saveBtn) {
        saveBtn.disabled = false;
        saveBtn.textContent = pt('ai.save_reflection') || 'Save Reflection';
        saveBtn.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }

    try {
        console.log('[AI] Fetching reflection prompt for lang=' + lang);
        const response = await fetch('/api/ai/reflection-prompt?lang=' + lang, { credentials: 'include' });
        console.log('[AI] Reflection API response status:', response.status);
        if (!response.ok) throw new Error('API returned ' + response.status);
        const data = await response.json();
        console.log('[AI] Reflection data:', JSON.stringify(data).substring(0, 200));

        textEl.textContent = data.prompt;
        if (badgeEl && data.ai_generated) badgeEl.style.display = 'inline';

        // Show with fade-in
        box.style.display = 'block';
        box.style.opacity = '0';
        box.style.transition = 'opacity 0.5s ease';
        setTimeout(function() { box.style.opacity = '1'; }, 50);

        // Scroll to the reflection prompt
        setTimeout(function() { box.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 300);

        console.log('[AI] Reflection prompt loaded successfully');
    } catch (e) {
        console.error('[AI] Reflection prompt error:', e);
    }
}

async function saveReflectionResponse() {
    const textEl = document.getElementById('aiReflectionPromptText');
    const responseEl = document.getElementById('aiReflectionResponse');
    const saveBtn = document.getElementById('aiReflectionSaveBtn');
    if (!responseEl || !textEl) return;

    const reflectionText = responseEl.value.trim();
    if (!reflectionText) {
        window.showMessage(pt('ai.reflection_empty') || 'Please write something before saving.', 'info');
        return;
    }

    // F8: Format reflection with clear structure — question and answer clearly separated
    const dateStr = formatDate(currentDate);
    const prompt = textEl.textContent;
    const reflectionEntry = '\n\n── ✨ Reflection ──\n💭 ' + prompt + '\n✍️ ' + reflectionText + '\n───────────────';

    try {
        if (saveBtn) {
            saveBtn.disabled = true;
            saveBtn.textContent = '...';
        }

        // Load current notes first
        const loadResp = await fetch('/api/parameters?date=' + dateStr, { credentials: 'include' });
        let currentNotes = '';
        if (loadResp.ok) {
            const loadData = await loadResp.json();
            if (loadData.success && loadData.data && loadData.data.notes) {
                currentNotes = loadData.data.notes;
            }
        }

        // Append reflection to notes
        const updatedNotes = currentNotes + reflectionEntry;

        const response = await fetch('/api/parameters/save-notes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ date: dateStr, notes: updatedNotes })
        });

        if (response.ok) {
            const lang = localStorage.getItem('selectedLanguage') || 'en';
            const savedMsgs = {
                'en': 'Reflection saved.',
                'he': 'הרפלקציה נשמרה.',
                'ar': 'تم حفظ التأمل.',
                'ru': 'Размышление сохранено.'
            };
            window.showMessage(savedMsgs[lang] || savedMsgs['en'], 'success', 3000, true);

            // Visual confirmation — change textarea to read-only with success styling
            responseEl.readOnly = true;
            responseEl.style.borderColor = '#10b981';
            responseEl.style.background = 'rgba(16, 185, 129, 0.05)';
            if (saveBtn) {
                saveBtn.textContent = '✓';
                saveBtn.style.background = '#10b981';
            }

            // F8: Update the notes textarea on the diary page to show the saved reflection
            var notesInput = document.getElementById('notesInput');
            if (notesInput) {
                notesInput.value = updatedNotes;
            }
        } else {
            throw new Error('Save failed');
        }
    } catch (e) {
        console.error('[AI] Reflection save error:', e);
        window.showMessage(pt('error.saving') || 'Error saving reflection', 'error');
        if (saveBtn) {
            saveBtn.disabled = false;
            saveBtn.textContent = pt('ai.save_reflection') || 'Save Reflection';
        }
    }
}

console.log('Parameters-social.js loaded - FIXED VERSION with calendar display and no auto-loading');

// =====================
// G9: Post-Save AI — Config-aware dispatcher
// Checks server config to decide: V3 (no diary AI) vs V4 (ML feedback or reflection)
// =====================

async function loadPostSaveAI() {
    try {
        // G13: Cache config for the session to avoid a network call on every save.
        // In V3, diary_reflection_enabled is always false, so this saves a round-trip.
        var cachedConfig = sessionStorage.getItem('ai_config');
        var config;
        if (cachedConfig) {
            config = JSON.parse(cachedConfig);
        } else {
            const configResp = await fetch('/api/ai/config', { credentials: 'include' });
            if (!configResp.ok) {
                console.log('[AI] Config fetch failed, skipping diary AI');
                return;
            }
            config = await configResp.json();
            sessionStorage.setItem('ai_config', JSON.stringify(config));
        }
        console.log('[AI] Config:', JSON.stringify(config));

        // V3: ENABLE_AI_DIARY_REFLECTION = False — no diary AI at all
        if (!config.diary_reflection_enabled) {
            console.log('[AI] Diary reflection disabled (V3 mode), skipping');
            return;
        }

        // V4: Check if user has opted out
        if (!config.user_ai_feedback_preference) {
            console.log('[AI] User has disabled AI feedback');
            return;
        }

        // V4: Show ML-based check-in feedback (not reflection question)
        if (config.checkin_feedback_enabled) {
            loadCheckinFeedback();
        }
    } catch (e) {
        console.error('[AI] Post-save AI check error:', e);
    }
}

async function loadCheckinFeedback() {
    const box = document.getElementById('aiReflectionBox');
    const textEl = document.getElementById('aiReflectionPromptText');
    const badgeEl = document.getElementById('aiReflectionBadge');
    if (!box || !textEl) return;

    const lang = localStorage.getItem('selectedLanguage') || 'en';

    try {
        console.log('[AI] Fetching check-in feedback for lang=' + lang);
        var response = await fetch('/api/ai/checkin-feedback?lang=' + lang, { credentials: 'include' });
        if (!response.ok) throw new Error('API returned ' + response.status);
        var data = await response.json();
        console.log('[AI] Feedback data:', JSON.stringify(data).substring(0, 200));

        if (!data.enabled || !data.feedback) {
            console.log('[AI] Feedback not available');
            return;
        }

        // G11: Only modify DOM after confirming we have feedback to show
        var titleEl = document.getElementById('aiReflectionTitle');
        if (titleEl) titleEl.textContent = pt('ai.feedback_title') || 'Personal Insight';
        // Hide the response textarea and save button — feedback doesn't require user action
        var responseEl = document.getElementById('aiReflectionResponse');
        if (responseEl) responseEl.style.display = 'none';
        var saveBtn = document.getElementById('aiReflectionSaveBtn');
        if (saveBtn) saveBtn.style.display = 'none';

        // G9: Add dismiss and toggle buttons if not already present
        var feedbackActions = document.getElementById('aiFeedbackActions');
        if (!feedbackActions) {
            feedbackActions = document.createElement('div');
            feedbackActions.id = 'aiFeedbackActions';
            feedbackActions.style.cssText = 'display: flex; justify-content: space-between; align-items: center; margin-top: 12px;';
            var dismissBtn = document.createElement('button');
            dismissBtn.id = 'aiFeedbackDismissBtn';
            dismissBtn.textContent = pt('ai.feedback_dismiss') || 'Dismiss';
            dismissBtn.style.cssText = 'background: none; border: 1px solid rgba(102, 126, 234, 0.3); color: #667eea; padding: 6px 14px; border-radius: 8px; font-size: 0.8rem; cursor: pointer;';
            dismissBtn.onclick = function() {
                box.style.opacity = '0';
                setTimeout(function() { box.style.display = 'none'; }, 500);
            };
            var toggleBtn = document.createElement('button');
            toggleBtn.id = 'aiFeedbackToggle';
            toggleBtn.textContent = pt('ai.feedback_turn_off') || 'Turn off insights';
            toggleBtn.style.cssText = 'background: none; border: none; color: var(--gray, #999); padding: 4px 8px; font-size: 0.75rem; cursor: pointer; text-decoration: underline;';
            toggleBtn.onclick = async function() {
                try {
                    await fetch('/api/ai/checkin-feedback/preference', {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        credentials: 'include',
                        body: JSON.stringify({ ai_checkin_feedback: false })
                    });
                    // G13: Invalidate cached config so next save respects the new preference
                    sessionStorage.removeItem('ai_config');
                    box.style.opacity = '0';
                    setTimeout(function() { box.style.display = 'none'; }, 500);
                    var offMsg = { 'en': 'Insights turned off. You can re-enable in Settings.', 'he': 'תובנות כובו. ניתן להפעיל מחדש בהגדרות.', 'ar': 'تم إيقاف الرؤى. يمكنك إعادة تفعيلها في الإعدادات.', 'ru': 'Инсайты отключены. Вы можете включить их в Настройках.' };
                    window.showMessage(offMsg[lang] || offMsg['en'], 'info', 4000, true);
                } catch (err) {
                    console.error('[AI] Toggle feedback error:', err);
                }
            };
            feedbackActions.appendChild(dismissBtn);
            feedbackActions.appendChild(toggleBtn);
            box.appendChild(feedbackActions);
        } else {
            // G11: Update button text on subsequent calls (handles language change mid-session)
            var existingDismiss = document.getElementById('aiFeedbackDismissBtn');
            if (existingDismiss) existingDismiss.textContent = pt('ai.feedback_dismiss') || 'Dismiss';
            var existingToggle = document.getElementById('aiFeedbackToggle');
            if (existingToggle) existingToggle.textContent = pt('ai.feedback_turn_off') || 'Turn off insights';
        }

        textEl.textContent = data.feedback;
        textEl.style.fontStyle = 'normal';
        if (badgeEl) badgeEl.style.display = 'none'; // Not AI-generated, curated

        // Show with fade-in
        box.style.display = 'block';
        box.style.opacity = '0';
        box.style.transition = 'opacity 0.5s ease';
        setTimeout(function() { box.style.opacity = '1'; }, 50);

        // Gentle scroll
        setTimeout(function() { box.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 300);

        // G9/G11: Auto-dismiss after 20 seconds for non-intrusive experience
        setTimeout(function() {
            if (box.style.display !== 'none') {
                box.style.opacity = '0';
                setTimeout(function() { box.style.display = 'none'; }, 500);
            }
        }, 20000);

        console.log('[AI] Check-in feedback displayed: ' + data.feedback_id);
    } catch (e) {
        console.error('[AI] Check-in feedback error:', e);
    }
}

window.loadPostSaveAI = loadPostSaveAI;
window.loadCheckinFeedback = loadCheckinFeedback;
// ===================
// PARAMETER TRIGGERS MANAGEMENT SYSTEM
// ===================

// State for triggers
let currentTriggers = {};
let parameterAlerts = [];

// View user parameters function
window.viewUserParameters = function(userId, username) {
    // Create modal to display user's parameters
    const modalHtml = `
        <div id="userParametersModal" class="modal" style="display: block; position: fixed; z-index: 10000; left: 0; top: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5);">
            <div class="modal-content" style="background: white; margin: 5% auto; padding: 30px; width: 90%; max-width: 800px; border-radius: 20px; max-height: 80vh; overflow-y: auto;">
                <span class="close" onclick="closeUserParametersModal()" style="float: right; font-size: 28px; cursor: pointer;">&times;</span>
                <h2 data-i18n="parameters.view_user">${username}'s Parameters</h2>
                <div id="userParametersContent">${pt('params.loading_text') || 'Loading...'}</div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHtml);

    // Load user's parameters
    fetch(`/api/parameters/user/${userId}`)
        .then(response => response.json())
        .then(data => {
            displayUserParameters(data, userId, username);
            // Add trigger controls after loading parameters
            setTimeout(() => {
                addTriggerControls(userId, username);
            }, 500);
        })
        .catch(error => {
            console.error('Error loading user parameters:', error);
            document.getElementById('userParametersContent').innerHTML =
                '<p style="color: red;">' + (pt('params.error_loading_params') || 'Error loading parameters') + '</p>';
        });
}

function displayUserParameters(data, userId, username) {
    const content = document.getElementById('userParametersContent');
    if (!content) return;

    if (!data.parameters || data.parameters.length === 0) {
        content.innerHTML = '<p>No parameters available for this user.</p>';
        return;
    }

    let html = '<div class="parameters-history" style="margin-top: 20px;">';

    // Group parameters by date
    const paramsByDate = {};
    data.parameters.forEach(param => {
        const date = new Date(param.date).toLocaleDateString();
        if (!paramsByDate[date]) {
            paramsByDate[date] = [];
        }
        paramsByDate[date].push(param);
    });

    // Display parameters organized by date
    Object.entries(paramsByDate).forEach(([date, params]) => {
        html += `
            <div style="margin-bottom: 20px; padding: 15px; background: #f9f9f9; border-radius: 10px;">
                <h4 style="color: #2d3436; margin-bottom: 10px;">${date}</h4>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px;">
        `;

        params.forEach(param => {
            const icon = getParameterIcon(param.parameter_name);
            const value = param.value || 'N/A';
            const color = getValueColor(param.parameter_name, value);

            html += `
                <div style="padding: 10px; background: white; border-radius: 8px; border-inline-start: 3px solid ${color};">
                    <div style="font-size: 12px; color: #666;">${icon} ${param.parameter_name}</div>
                    <div style="font-size: 18px; font-weight: bold; color: ${color};">${value}/4</div>
                </div>
            `;
        });

        html += '</div></div>';
    });

    html += '</div>';
    content.innerHTML = html;

    // Add trigger settings if viewing another user's parameters that we follow
    const currentUserId = parseInt(localStorage.getItem('userId') || sessionStorage.getItem('userId'));
    if (userId && userId !== currentUserId) {
        // Check if we follow this user
        fetch('/api/following?per_page=100')   // F21: server default page is 50
            .then(response => response.json())
            .then(followingData => {
                const isFollowing = followingData.following?.some(u => u.id === userId);
                if (isFollowing) {
                    addTriggerSettings(content, userId, username);
                }
            })
            .catch(error => console.error('Error checking follow status:', error));
    }
}

// Add function to create trigger settings UI
function addTriggerSettings(container, userId, username) {
    const triggerContainer = document.createElement('div');
    triggerContainer.className = 'trigger-settings-container';
    triggerContainer.style.cssText = `
        background: #f8f9fa;
        border: 1px solid #dee2e6;
        border-radius: 8px;
        padding: 20px;
        margin: 20px 0;
    `;

    const title = document.createElement('h3');
    title.textContent = 'Alert Triggers';
    title.style.cssText = 'margin: 0 0 15px 0; color: #495057;';
    triggerContainer.appendChild(title);

    const description = document.createElement('p');
    description.textContent = `Set up alerts for ${username}'s parameters. You'll be notified when values are concerning for 1 or more consecutive days.`;
    description.style.cssText = 'color: #6c757d; margin-bottom: 20px; font-size: 14px;';
    triggerContainer.appendChild(description);

    // Parameter trigger settings
    const parameters = [
        { name: 'mood', label: 'Mood', icon: '😊',
          thresholds: { yellow: [2,2], orange: [[1,2],[2,1]], red: [1,1] } },
        { name: 'energy', label: 'Energy', icon: '⚡',
          thresholds: { yellow: [2,2], orange: [[1,2],[2,1]], red: [1,1] } },
        { name: 'sleep_quality', label: 'Sleep Quality', icon: '😴',
          thresholds: { yellow: [2,2], orange: [[1,2],[2,1]], red: [1,1] } },
        { name: 'physical_activity', label: 'Physical Activity', icon: '🏃',
          thresholds: { yellow: [2,2], orange: [[1,2],[2,1]], red: [1,1] } },
        { name: 'anxiety',
          label: (window.ANXIETY_DISPLAY_MODE === 'calm') ? 'Calmness' : 'Anxiety',
          icon: (window.ANXIETY_DISPLAY_MODE === 'calm') ? '😌' : '😰',
          thresholds: (window.ANXIETY_DISPLAY_MODE === 'calm')
            ? { yellow: [2,2], orange: [[1,2],[2,1]], red: [1,1] }
            : { yellow: [3,3], orange: [[3,4],[4,3]], red: [4,4] } }
    ];

    // Load existing triggers
    fetch(`/api/triggers/${userId}`)
        .then(response => response.json())
        .then(triggers => {
            const triggersForm = document.createElement('div');

            parameters.forEach(param => {
                const paramRow = document.createElement('div');
                paramRow.style.cssText = `
                    display: flex;
                    align-items: center;
                    padding: 10px;
                    border-bottom: 1px solid #e9ecef;
                `;

                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.id = `trigger-${param.name}`;
                checkbox.checked = triggers[param.name + '_alert'] || false;
                checkbox.style.cssText = 'margin-inline-end: 10px;';

                const label = document.createElement('label');
                label.htmlFor = `trigger-${param.name}`;
                label.style.cssText = `
                    flex: 1;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                `;
                label.innerHTML = `
                    <span style="font-size: 20px; margin-inline-end: 10px;">${param.icon}</span>
                    <span style="font-weight: 500;">${param.label}</span>
                `;

                const thresholdInfo = document.createElement('div');
                thresholdInfo.style.cssText = `
                    font-size: 12px;
                    color: #6c757d;
                    margin-inline-start: auto;
                `;

                if (param.name === 'anxiety' && window.ANXIETY_DISPLAY_MODE !== 'calm') {
                    // Anxiety mode: high values (3,4) are concerning
                    thresholdInfo.innerHTML = `
                        <span style="color: #ffc107;">●</span> 3 for 1+ days |
                        <span style="color: #ff9800;">●</span> 3&4 mix |
                        <span style="color: #f44336;">●</span> 4 for 1+ days
                    `;
                } else {
                    thresholdInfo.innerHTML = `
                        <span style="color: #ffc107;">●</span> 2 for 1+ days |
                        <span style="color: #ff9800;">●</span> 1&2 mix |
                        <span style="color: #f44336;">●</span> 1 for 1+ days
                    `;
                }

                paramRow.appendChild(checkbox);
                paramRow.appendChild(label);
                paramRow.appendChild(thresholdInfo);
                triggersForm.appendChild(paramRow);
            });

            // Save button
            const saveButton = document.createElement('button');
            saveButton.textContent = 'Save Trigger Settings';
            saveButton.className = 'btn btn-primary';
            saveButton.style.cssText = `
                margin-top: 20px;
                padding: 10px 20px;
                background: #6B46C1;
                color: white;
                border: none;
                border-radius: 5px;
                cursor: pointer;
                font-weight: 500;
            `;

            saveButton.onclick = () => {
                const triggerSettings = {};
                parameters.forEach(param => {
                    const checkbox = document.getElementById(`trigger-${param.name}`);
                    triggerSettings[param.name + '_alert'] = checkbox.checked;
                });

                fetch(`/api/triggers/${userId}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(triggerSettings)
                })
                .then(response => response.json())
                .then(result => {
                    if (result.success) {
                        window.showNotification(pt('msg.trigger_removed') || 'Trigger settings saved successfully!', 'success');
                    } else {
                        window.showNotification(pt('params.error_trigger') || 'Error saving trigger settings', 'error');
                    }
                })
                .catch(error => {
                    console.error('Error saving triggers:', error);
                    window.showNotification(pt('params.error_trigger') || 'Error saving trigger settings', 'error');
                });
            };

            triggersForm.appendChild(saveButton);
            triggerContainer.appendChild(triggersForm);
        })
        .catch(error => {
            console.error('Error loading triggers:', error);
            triggerContainer.innerHTML += '<p style="color: red;">Error loading trigger settings</p>';
        });

    // Insert after the title but before the parameters
    const h2Title = container.querySelector('h2');
    if (h2Title && h2Title.nextSibling) {
        container.insertBefore(triggerContainer, h2Title.nextSibling);
    } else {
        container.appendChild(triggerContainer);
    }
}
function getParameterIcon(paramName) {
    const icons = {
        'mood': '😊',
        'energy': '⚡',
        'sleep_quality': '😴',
        'physical_activity': '🏃',
        'anxiety': '😰'
    };
    return icons[paramName] || '📊';
}

function getValueColor(paramName, value) {
    const val = parseInt(value);
    if (paramName === 'anxiety' && window.ANXIETY_DISPLAY_MODE !== 'calm') {
        // For anxiety mode, high is bad (stored value shown as-is)
        if (val >= 3) return '#ff4444';
        if (val === 2) return '#ff8800';
        return '#44ff44';
    } else {
        // For all others (and calm mode where display is already inverted), low is bad
        if (val <= 2) return '#ff4444';
        if (val === 3) return '#ff8800';
        return '#44ff44';
    }
}

window.closeUserParametersModal = function() {
    const modal = document.getElementById('userParametersModal');
    if (modal) modal.remove();
}

// Add trigger controls to the modal
function addTriggerControls(userId, username) {
    const triggerHtml = `
        <div class="trigger-controls" style="background: #f9f9f9; padding: 15px; border-radius: 8px; margin: 15px 0;">
            <h4 data-i18n="triggers.set">Set Alert Triggers</h4>
            <p style="font-size: 14px; color: #666;">
                Get alerts when ${username}'s parameters are concerning
            </p>

            <div class="trigger-options" style="margin: 15px 0;">
                <label style="display: block; margin: 8px 0;">
                    <input type="checkbox" id="moodTrigger" onchange="updateTrigger('mood')">
                    <span data-i18n="triggers.mood">Mood Alert</span>
                    <small style="color: #999;"> (Low: 1-2)</small>
                </label>

                <label style="display: block; margin: 8px 0;">
                    <input type="checkbox" id="energyTrigger" onchange="updateTrigger('energy')">
                    <span data-i18n="triggers.energy">Energy Alert</span>
                    <small style="color: #999;"> (Low: 1-2)</small>
                </label>

                <label style="display: block; margin: 8px 0;">
                    <input type="checkbox" id="sleepTrigger" onchange="updateTrigger('sleep')">
                    <span data-i18n="triggers.sleep">Sleep Quality Alert</span>
                    <small style="color: #999;"> (Low: 1-2)</small>
                </label>

                <label style="display: block; margin: 8px 0;">
                    <input type="checkbox" id="physicalTrigger" onchange="updateTrigger('physical')">
                    <span data-i18n="triggers.physical">Physical Activity Alert</span>
                    <small style="color: #999;"> (Low: 1-2)</small>
                </label>

                <label style="display: block; margin: 8px 0;">
                    <input type="checkbox" id="anxietyTrigger" onchange="updateTrigger('anxiety')">
                    <span data-i18n="triggers.anxiety">Anxiety Alert</span>
                    <small style="color: #999;"> (High: 3-4)</small>
                </label>
            </div>

            <button onclick="saveTriggers(${userId})" class="btn btn-primary" style="background: linear-gradient(135deg, #5A7A93 0%, #7B6BA0 100%); color: white; border: none; padding: 10px 20px; border-radius: 10px; cursor: pointer;">
                Save Trigger Settings
            </button>
        </div>
    `;

    // Find where to insert triggers in the modal
    const content = document.getElementById('userParametersContent');
    if (content) {
        // Insert at the top of the content
        content.insertAdjacentHTML('afterbegin', triggerHtml);
    }

    loadTriggers(userId);
}

async function loadTriggers(userId) {
    try {
        const response = await fetch(`/api/parameters/triggers/${userId}`);
        const data = await response.json();

        currentTriggers = data;

        if (document.getElementById('moodTrigger')) {
            document.getElementById('moodTrigger').checked = data.mood_alert || false;
            document.getElementById('energyTrigger').checked = data.energy_alert || false;
            document.getElementById('sleepTrigger').checked = data.sleep_alert || false;
            document.getElementById('physicalTrigger').checked = data.physical_alert || false;
            document.getElementById('anxietyTrigger').checked = data.anxiety_alert || false;
        }

    } catch (error) {
        console.error('Failed to load triggers:', error);
    }
}

window.updateTrigger = function(param) {
    const checkbox = document.getElementById(param + 'Trigger');
    if (checkbox) {
        currentTriggers[param + '_alert'] = checkbox.checked;
    }
}

window.saveTriggers = async function(userId) {
    try {
        const response = await fetch(`/api/parameters/triggers/${userId}`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                mood_alert: document.getElementById('moodTrigger')?.checked || false,
                energy_alert: document.getElementById('energyTrigger')?.checked || false,
                sleep_alert: document.getElementById('sleepTrigger')?.checked || false,
                physical_alert: document.getElementById('physicalTrigger')?.checked || false,
                anxiety_alert: document.getElementById('anxietyTrigger')?.checked || false
            })
        });

        const data = await response.json();
        if (data.success) {
            window.showMessage(pt('msg.trigger_removed') || 'Trigger settings saved', 'success');
        } else {
            window.showMessage(data.error || 'Failed to save triggers', 'error');
        }

    } catch (error) {
        console.error('Failed to save triggers:', error);
        window.showMessage(pt('msg.trigger_remove_failed') || 'Failed to save triggers', 'error');
    }
}

async function checkParameterAlerts() {
    try {
        console.log('[PJ812] checkParameterAlerts called - checking for trigger patterns');
        
        // PJ812 FIX: Check if user is logged in first to avoid 401 errors
        const sessionResponse = await fetch('/api/auth/session');
        if (!sessionResponse.ok || sessionResponse.status === 401) {
            console.log('[PJ812] User not logged in, skipping trigger check');
            return;
        }
        
        const sessionData = await sessionResponse.json();
        if (!sessionData.authenticated) {
            console.log('[PJ812] Session not authenticated, skipping trigger check');
            return;
        }
        
        console.log('[PJ812] User is authenticated, checking triggers...');
        const response = await fetch('/api/parameters/check-triggers');
        
        if (!response.ok) {
            console.log('[PJ812] check-triggers returned status:', response.status);
            return;
        }
        
        const data = await response.json();

        console.log('[PJ812] check-triggers response:', data);
        
        if (data.alerts && data.alerts.length > 0) {
            console.log(`[PJ812] Found ${data.alerts.length} trigger patterns`);
            console.log(`[PJ812] Alerts created: ${data.alerts_created || 0}, Duplicates skipped: ${data.alerts_skipped_duplicate || 0}`);
            
            // PJ812: Only show visual feedback if configured
            // Database alerts are now created by the backend and will appear in /api/alerts
            if (TRIGGER_ALERT_DISPLAY_MODE === 'overlay') {
                displayParameterAlerts(data.alerts);
            }
            
            // PJ812: Refresh the alerts list to show any newly created alerts
            if (data.alerts_created > 0 && typeof loadAlerts === 'function') {
                console.log('[PJ812] New alerts created, refreshing alerts list...');
                setTimeout(() => {
                    loadAlerts().catch(err => console.error('[PJ812] Error refreshing alerts:', err));
                }, 500);
            }
        } else {
            console.log('[PJ812] No trigger patterns found');
        }

    } catch (error) {
        console.error('[PJ812] Failed to check alerts:', error);
    }
}

function displayParameterAlerts(alerts) {
    // PJ810: Check display mode configuration
    if (TRIGGER_ALERT_DISPLAY_MODE === 'disabled') {
        console.log('[PJ810] Trigger alert display is disabled');
        return;
    }
    
    // PJ810: Standard mode - add to Alerts section like other notifications
    if (TRIGGER_ALERT_DISPLAY_MODE === 'standard') {
        displayParameterAlertsStandard(alerts);
        return;
    }
    
    // Original overlay mode - yellow floating alerts
    let alertContainer = document.getElementById('parameterAlerts');
    if (!alertContainer) {
        alertContainer = document.createElement('div');
        alertContainer.id = 'parameterAlerts';
        alertContainer.style.cssText = 'position: fixed; top: 80px; right: 20px; z-index: 1000; max-width: 350px;';
        document.body.appendChild(alertContainer);
    }

    alerts.forEach(alert => {
        const alertDiv = document.createElement('div');
        // PJ806 FIX: Handle both new schema (with level) and old schema (without level)
        const alertLevel = alert.level || 'warning';  // Default to warning if no level
        const bgColor = alertLevel === 'critical' ? '#ff4444' :
                        alertLevel === 'high' ? '#ff8800' : '#ffcc00';

        alertDiv.style.cssText = `
            background: ${bgColor};
            color: white;
            padding: 15px;
            margin: 10px 0;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.2);
            animation: slideIn 0.3s ease;
        `;

        // PJ806 FIX: Handle both schema formats for dates/values display
        let datesDisplay = '';
        let valuesDisplay = '';
        if (alert.dates && alert.dates.length >= 2) {
            datesDisplay = `Dates: ${alert.dates[0]} and ${alert.dates[alert.dates.length - 1]}`;
        } else if (alert.end_date) {
            // Old schema format
            datesDisplay = `End date: ${alert.end_date}`;
        }
        if (alert.values && alert.values.length > 0) {
            valuesDisplay = `Values: ${alert.values.join(', ')}`;
        } else if (alert.condition_text) {
            // Old schema format
            valuesDisplay = `Condition: ${alert.condition_text}`;
        }

        alertDiv.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <strong>${alertLevel.toUpperCase()} ALERT</strong>
                <button onclick="this.parentElement.parentElement.remove()"
                        style="background: none; border: none; color: white; cursor: pointer; font-size: 20px;">✕</button>
            </div>
            <div style="margin-top: 8px;">
                <strong>${alert.user || 'Unknown'}</strong> - ${alert.parameter || 'parameter'}
            </div>
            <div style="font-size: 12px; margin-top: 5px;">
                ${datesDisplay}<br>
                ${valuesDisplay}
            </div>
        `;

        document.getElementById('parameterAlerts').appendChild(alertDiv);

        // Auto-remove after 30 seconds
        setTimeout(() => alertDiv.remove(), 30000);
    });
}

// PJ812: Updated function - no longer adds ephemeral DOM alerts
// Alerts are now created in the database by the backend and will be
// loaded by loadAlerts() which fetches from /api/alerts
function displayParameterAlertsStandard(alerts) {
    console.log('[PJ812] displayParameterAlertsStandard called with', alerts.length, 'patterns');
    console.log('[PJ812] These alerts are now persisted in the database');
    console.log('[PJ812] They will appear in the Alerts section via loadAlerts()');
    
    // PJ812: No longer adding ephemeral DOM alerts that would vanish
    // The backend now creates real database alerts that persist
    // loadAlerts() will fetch and display them properly
    
    // If you want to show a brief notification that new alerts were found:
    if (alerts.length > 0 && typeof showNotification === 'function') {
        // Only show if this is genuinely new (not already showing in alerts)
        const alertsContainer = document.getElementById('alertsList');
        if (alertsContainer) {
            const existingAlertCount = alertsContainer.querySelectorAll('.alert-item').length;
            if (existingAlertCount === 0) {
                console.log('[PJ812] No existing alerts in DOM, loadAlerts will populate');
            }
        }
    }
}

// Add CSS animation for alerts
if (!document.getElementById('parameterAlertsStyles')) {
    const style = document.createElement('style');
    style.id = 'parameterAlertsStyles';
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
}

// PJ812 FIX: The /api/parameters/check-triggers endpoint now creates database alerts.
// Alerts are created with 24-hour duplicate detection per (watcher, user, parameter) combo.
// This polling triggers alert creation and emails for users who have email_on_alert enabled.
// loadAlerts() fetches the persisted alerts from /api/alerts.
// PJ812: Increased interval to 5 minutes (300000ms) to prevent excessive API calls.
// PJ812: Now checks if user is logged in before making API call to avoid 401 errors.
// PJ812: Triggers are already processed when users save diary entries.
// This poll is just a backup check. Delayed 60s so home screen loads first.
setInterval(checkParameterAlerts, 300000);  // 5 min interval

document.addEventListener('DOMContentLoaded', function() {
    console.log('[PJ812] parameters-social.js loaded - trigger check delayed 60s for page load');
    setTimeout(checkParameterAlerts, 60000);
});

// Export trigger functions
window.viewUserParameters = viewUserParameters;
window.closeUserParametersModal = closeUserParametersModal;
window.checkParameterAlerts = checkParameterAlerts;

console.log('[V2] Parameters-social.js vB7 loaded - Privacy reset fix, cache-buster B7');


/* ==========================================================================================
 * A26 (item 2): First-check-in daily reminder offer.
 *
 * The very first time someone completes a check-in, offer — once, gently — to email them a
 * diary reminder at 19:00. The offer explains that it can always be managed from Settings and
 * that the first email may land in spam, because a reminder that silently disappears into a
 * spam folder is worse than no reminder at all.
 *
 * Self-contained and additive: it defines window.TSDiaryReminder and touches nothing else.
 * This file is loaded by BOTH index.html and parameters.html, so a single copy covers the
 * full diary save AND the home-page one-tap check-in.
 *
 * Guards, in order — the prompt is skipped unless every one of them passes:
 *   1. never asked before on this browser (localStorage)
 *   2. the daily reminder is not already switched on
 *   3. this really is the user's first day of data (<= 1 recorded date)
 * ========================================================================================== */
(function () {
    if (window.TSDiaryReminder) return;   // defensive: never define twice

    var ASKED_KEY = 'therasocial_diary_reminder_asked';
    var REMINDER_TIME = '19:00';
    var MODAL_ID = 'tsA26ReminderModal';
    // A26 audit fix: in-memory twin of the localStorage flag. With storage blocked
    // (Safari private mode, hardened cookie settings) markAsked() is a no-op, and the
    // user would be re-prompted after every save on their first day.
    var askedThisSession = false;
    var lastFocusedBeforeModal = null;

    function tr(key, fallback) {
        try {
            if (window.i18n && window.i18n.translate) {
                var v = window.i18n.translate(key);
                if (v && v !== key) return v;
            }
        } catch (e) { /* fall through to the English fallback */ }
        return fallback;
    }

    function alreadyAsked() {
        if (askedThisSession) return true;
        try { return localStorage.getItem(ASKED_KEY) === 'true'; } catch (e) { return false; }
    }

    function markAsked() {
        askedThisSession = true;   // holds even when storage is unavailable
        try { localStorage.setItem(ASKED_KEY, 'true'); } catch (e) { /* storage blocked: session flag still holds */ }
    }

    function isRtl() {
        try {
            var lang = localStorage.getItem('selectedLanguage') || 'en';
            return lang === 'he' || lang === 'ar';
        } catch (e) { return false; }
    }

    function toast(message, type) {
        try {
            if (typeof window.showNotification === 'function') { window.showNotification(message, type); return; }
            if (typeof window.showMessage === 'function') { window.showMessage(message, type); return; }
        } catch (e) { /* no toast host on this page — the modal already closed, so stay silent */ }
    }

    function closeModal() {
        var el = document.getElementById(MODAL_ID);
        if (el && el.parentNode) el.parentNode.removeChild(el);
        document.removeEventListener('keydown', onKeydown, true);
        // Return focus where the user left it (matches what TSGiftBox does).
        try { if (lastFocusedBeforeModal && lastFocusedBeforeModal.focus) lastFocusedBeforeModal.focus(); } catch (e) {}
        lastFocusedBeforeModal = null;
    }

    function onKeydown(e) {
        if (e.key === 'Escape' || e.key === 'Esc') {
            // A26 audit fix: this listener is on the CAPTURE phase, so without stopping
            // propagation a single Escape would also reach the gift box's own document-level
            // handler and silently destroy an unopened gift the user never saw.
            e.stopPropagation();
            if (e.preventDefault) e.preventDefault();
            markAsked();
            closeModal();
            return;
        }
        // Keep Tab inside the dialog — the page behind is not inert.
        if (e.key === 'Tab') {
            var modal = document.getElementById(MODAL_ID);
            if (!modal) return;
            var f = modal.querySelectorAll('button');
            if (!f.length) return;
            var first = f[0], last = f[f.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault(); last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault(); first.focus();
            } else if (!modal.contains(document.activeElement)) {
                e.preventDefault(); first.focus();
            }
        }
    }

    async function enableReminder() {
        markAsked();
        closeModal();
        try {
            // A26 audit fix: the reminder cron matches on (timezone, time) pairs, and a brand-new
            // user has no settings row, so diary_reminder_timezone would fall back to the column
            // default of 'UTC' — the promised 19:00 would have fired at 19:00 UTC (22:00 in
            // Israel, 12:00 in Los Angeles). Resolve the user's timezone first and send both,
            // exactly as the Settings time-picker path already does.
            var timezone = 'UTC';
            try {
                var tzResp = await fetch('/api/city-timezone', { credentials: 'include' });
                if (tzResp.ok) {
                    var tzData = await tzResp.json();
                    timezone = tzData.timezone || 'UTC';
                }
            } catch (tzErr) {
                console.warn('[A26 reminder] Could not resolve timezone, using UTC:', tzErr);
            }
            var resp = await fetch('/api/notification-settings', {
                method: 'PUT',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email_daily_diary_reminder: true,
                    diary_reminder_time: REMINDER_TIME,
                    diary_reminder_timezone: timezone
                })
            });
            if (!resp.ok) throw new Error('HTTP ' + resp.status);
            toast(tr('reminder.prompt_enabled', 'Daily reminder set for 19:00'), 'success');
            // Keep any Settings toggles that are already on the page in sync.
            ['settingsDiaryReminder', 'dailyDiaryReminderToggle', 'mobileDailyDiaryReminderToggle'].forEach(function (id) {
                var el = document.getElementById(id);
                if (el) el.checked = true;
            });
            ['diaryReminderTimeInput', 'mobileDiaryReminderTimeInput'].forEach(function (id) {
                var el = document.getElementById(id);
                if (el) el.value = REMINDER_TIME;
            });
        } catch (err) {
            console.error('[A26 reminder] Could not enable the daily reminder:', err);
            toast(tr('reminder.prompt_failed', "Couldn't save the reminder. You can turn it on in Settings."), 'error');
        }
    }

    function buildModal() {
        var rtl = isRtl();
        var overlay = document.createElement('div');
        overlay.id = MODAL_ID;
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-labelledby', MODAL_ID + 'Title');
        overlay.style.cssText =
            'position: fixed; inset: 0; z-index: 100050; background: rgba(45, 55, 72, 0.45);' +
            'display: flex; align-items: center; justify-content: center; padding: 20px;' +
            '-webkit-backdrop-filter: blur(2px); backdrop-filter: blur(2px);';
        overlay.setAttribute('dir', rtl ? 'rtl' : 'ltr');

        var card = document.createElement('div');
        card.style.cssText =
            'background: #fff; border-radius: 18px; max-width: 420px; width: 100%;' +
            'padding: 26px 24px 22px; box-shadow: 0 20px 60px rgba(0,0,0,0.22);' +
            'text-align: ' + (rtl ? 'right' : 'left') + '; max-height: 88vh; overflow-y: auto;' +
            "font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;";

        var icon = document.createElement('div');
        icon.textContent = '🔔';
        icon.setAttribute('aria-hidden', 'true');
        icon.style.cssText = 'font-size: 30px; line-height: 1; margin-bottom: 12px;';

        var h = document.createElement('h3');
        h.id = MODAL_ID + 'Title';
        h.textContent = tr('reminder.prompt_title', 'Want a gentle daily reminder?');
        h.style.cssText = 'margin: 0 0 8px 0; font-size: 1.18rem; font-weight: 700; color: #2D3748; line-height: 1.35;';

        var body = document.createElement('p');
        body.textContent = tr('reminder.prompt_body', 'We can email you at 19:00 each day, so filling in your diary stays easy to remember.');
        body.style.cssText = 'margin: 0 0 14px 0; font-size: 0.95rem; color: #4B5563; line-height: 1.55;';

        var notes = document.createElement('div');
        notes.style.cssText =
            'background: #F4F7FA; border-radius: 12px; padding: 12px 14px; margin-bottom: 18px;' +
            'font-size: 0.82rem; color: #5A6B7C; line-height: 1.5;';

        var settingsNote = document.createElement('p');
        settingsNote.textContent = tr('reminder.prompt_settings_note', 'You can change the time or turn this off at any time in Settings.');
        settingsNote.style.cssText = 'margin: 0 0 8px 0;';

        var spamNote = document.createElement('p');
        spamNote.textContent = tr('reminder.prompt_spam_note', 'The first email may land in your spam folder. If it does, please open it there and mark the sender as safe.');
        spamNote.style.cssText = 'margin: 0;';

        notes.appendChild(settingsNote);
        notes.appendChild(spamNote);

        var actions = document.createElement('div');
        actions.style.cssText = 'display: flex; flex-direction: column; gap: 10px;';

        var yes = document.createElement('button');
        yes.type = 'button';
        yes.textContent = tr('reminder.prompt_accept', 'Yes, remind me at 19:00');
        yes.style.cssText =
            'width: 100%; padding: 13px 18px; border: none; border-radius: 12px; cursor: pointer;' +
            'background: linear-gradient(135deg, #6B8BA4 0%, #7a9ab3 100%); color: #fff;' +
            'font-size: 0.97rem; font-weight: 600; min-height: 46px;' +
            'box-shadow: 0 4px 12px rgba(107,139,164,0.30); font-family: inherit;';
        yes.addEventListener('click', enableReminder);

        var no = document.createElement('button');
        no.type = 'button';
        no.textContent = tr('reminder.prompt_decline', 'Not now');
        no.style.cssText =
            'width: 100%; padding: 11px 18px; border: none; border-radius: 12px; cursor: pointer;' +
            'background: transparent; color: #6B7280; font-size: 0.92rem; font-weight: 500;' +
            'min-height: 44px; font-family: inherit;';
        no.addEventListener('click', function () { markAsked(); closeModal(); });

        actions.appendChild(yes);
        actions.appendChild(no);

        card.appendChild(icon);
        card.appendChild(h);
        card.appendChild(body);
        card.appendChild(notes);
        card.appendChild(actions);
        overlay.appendChild(card);

        // Dismissing by clicking the backdrop counts as "not now", not as "ask me again".
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) { markAsked(); closeModal(); }
        });

        try { lastFocusedBeforeModal = document.activeElement; } catch (e) { lastFocusedBeforeModal = null; }
        document.body.appendChild(overlay);
        document.addEventListener('keydown', onKeydown, true);
        try { yes.focus(); } catch (e) { /* focus is a nicety, not a requirement */ }
    }

    async function shouldOffer() {
        if (alreadyAsked()) return false;

        // Guard 2: don't offer something the user already has switched on.
        try {
            var sResp = await fetch('/api/notification-settings', { credentials: 'include' });
            if (sResp.ok) {
                var settings = await sResp.json();
                if (settings && settings.email_daily_diary_reminder) { markAsked(); return false; }
            }
        } catch (e) { /* settings unreachable — fall through to the first-day check */ }

        // Guard 3: only during the user's first few days of data, so long-standing users are
        // never nagged.
        // A26 audit fix: /api/parameters/dates returns HTTP 200 with {success:false, dates:[]}
        // when it errors, so checking dResp.ok alone let a two-year user through as "0 dates".
        // Require an explicit success AND a small recorded-date count.
        // A51 (Hebrew note H1): a new user reported never receiving the daily reminder — not
        // even in spam. The daily reminder is off by default and this modal is the only place a
        // typical user turns it on; the old gate offered it on EXACTLY the first check-in, so if
        // that single prompt was missed (gift-box collision, a reload, or a quick dismissal) the
        // user was never offered it again. Widen the window to the first few check-ins (<= 3) so
        // a missed day-1 prompt is recovered, while established users (> 3 days) are still never
        // nagged. NOTE: the reminder itself is already fully independent of every other
        // notification setting — both the backend PUT (/api/notification-settings) and the
        // Settings UI toggle it on its own — so no "separation" fix is needed there.
        try {
            var dResp = await fetch('/api/parameters/dates', { credentials: 'include' });
            if (!dResp.ok) return false;
            var data = await dResp.json();
            if (!data || data.success === false) return false;
            var dates = Array.isArray(data) ? data : (data.dates || []);
            if (!Array.isArray(dates)) return false;
            if (dates.length < 1 || dates.length > 3) {
                if (dates.length > 3) markAsked();
                return false;
            }
        } catch (e) {
            return false;   // can't confirm it's an early check-in -> stay quiet
        }
        return true;
    }

    // A26 audit fix: on the diary page the FIRST save also triggers the gift box
    // (window.TSGiftBox, overlay #ts-gift-overlay at z-index 100003). Both features key off
    // "first check-in", so that collision is the normal path, not an edge case — this modal
    // would have covered the unopened gift. Wait for the gift to be dismissed before asking,
    // and give up rather than stacking if the user leaves it open.
    function giftBoxOpen() {
        return !!document.getElementById('ts-gift-overlay');
    }

    // A26 audit fix (round 2): sampling "is the gift open?" once was not enough. The gift
    // renders after its own /api/gift/daily round-trip, so on a slow or cold endpoint it can
    // still be in flight at the moment we look — and would then pop up UNDERNEATH this modal.
    // Only build once the gift has had a fair chance to appear (GIFT_GRACE_TICKS) AND is not
    // currently on screen.
    var GIFT_GRACE_TICKS = 3;    // ~3s of settle time before we consider the coast clear
    var GIFT_MAX_TICKS = 60;     // ~60s: user is lingering on the gift — don't interrupt at all

    function showWhenClear(attempt) {
        attempt = attempt || 0;
        if (alreadyAsked() || document.getElementById(MODAL_ID)) return;
        if (giftBoxOpen() || attempt < GIFT_GRACE_TICKS) {
            if (attempt > GIFT_MAX_TICKS) return;
            setTimeout(function () { showWhenClear(attempt + 1); }, 1000);
            return;
        }
        buildModal();
        // Belt and braces: if the gift still manages to arrive right after we opened, step
        // aside rather than covering it — the reminder can wait for the next check-in.
        setTimeout(function () {
            if (giftBoxOpen() && document.getElementById(MODAL_ID)) {
                closeModal();
                setTimeout(function () { showWhenClear(GIFT_GRACE_TICKS); }, 1000);
            }
        }, 700);
    }

    async function onCheckinSaved() {
        try {
            if (alreadyAsked()) return;
            if (document.getElementById(MODAL_ID)) return;   // already on screen
            if (!(await shouldOffer())) return;
            // Let the existing save toast be read first.
            setTimeout(function () { showWhenClear(0); }, 1400);
        } catch (err) {
            console.error('[A26 reminder] offer skipped:', err);
        }
    }

    window.TSDiaryReminder = { onCheckinSaved: onCheckinSaved };
})();

// B204 audit 1: JS-string escape for values placed inside on*="fn('...')" attributes.
function _psJsArg(v) {
    return String(v === null || v === undefined ? '' : v).replace(/[\\'"<>&\n\r\u2028\u2029]/g,
        function (c) { return '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'); });
}
