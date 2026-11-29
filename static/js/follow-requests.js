// Version B253 (DD21): no content change; ?v bumped B252->B253 in lockstep (DD21 changes are in app.py and index.html: Personalized Insights / Week at a Glance no longer cut off, monthly e-mail report).
// Version B252 (DD20 = DD19 rev 1): no content change; ?v bumped B251->B252 in lockstep (ROUND RESULT: GREEN (review of DD19 found only minor functional / aesthetic issues; no major or moderate defects; fixes are in app.py and index.html, marked "DD20")).
// Version B251 (DD19 = DD18 rev 1): no content change; ?v bumped B250->B251 in lockstep (ROUND RESULT: YELLOW (review of DD18 found a small set of moderate issues, none critical; fixed in app.py and index.html, marked "DD19")).
// Version B250 (DD18): no content change; ?v bumped B249->B250 in lockstep (DD18 changes are in index.html and app.py: "Completed a check-in" trigger, trigger authorization review, performance items #P9-#P16).
// Version B249 (DD17 = DD16 rev 1): no content change; ?v bumped B248->B249 in lockstep (ROUND RESULT: GREEN (review of DD16 found only minor functional / aesthetic issues; no major or moderate defects); fixes are in index.html and app.py).
// Version B248 (DD16 = DD15 rev 1): no content change; ?v bumped B247->B248 in lockstep (ROUND RESULT: RED (review of DD15 found a MAJOR defect, fixed here, marked "DD16"); fixes are in index.html and app.py).
// Version B247 (DD15): ONE line (#P7, marked DD15): the page-load fetch of /api/follow-requests/received for badge updates now runs only when a badge element
//   (#follow-requests-badge or .nav-follow-badge) is on the page. No page has one today (index.html loads this file without the badge or the
//   container), so the request was fetched and never shown. sendFollowRequest / accept / reject are unchanged. ?v bumped B246->B247.
// Version B246 (DD14 = DD13 rev 1): no content change; ?v bumped in lockstep (B205->B246; header lines for B206-B245 were not added, the code is unchanged since B205). Checked with the DD14 pages on PostgreSQL in Chrome (phone emulation) and WebKitGTK.
// Version B205 (F6): no content change; ?v bumped B204->B205 in lockstep.
// Version B204 (A94): no content change; ?v bumped B203->B204 in lockstep. Checked against the
//   new strict CSP: every inline handler this file builds is picked up by app.py's handler
//   bridge (no eval, string timers or javascript: links here).
// Complete Follow Requests Management for TheraSocial
// follow-requests.js - Full Implementation
// MVP-FIX: Replaced alert() with toast notifications
//
// Version B185 (A41): (referenced as ?v=B185, in lockstep with index/circles/parameters).
//   1. TIMEZONE FIX: formatTimeAgo() now parses the backend's naive-UTC timestamps as UTC
//      (via _tsToDate) instead of local time, so "x minutes/hours ago" and the fallback date
//      are correct for non-UTC users (previously an Israel/UTC+3 user saw a fresh request as
//      "3 hours ago"). Idempotent — timestamps that already carry a Z/offset are untouched.
//   2. XSS hardening (defense-in-depth): requester_name is HTML-escaped before going into
//      innerHTML, matching the escaping already used in circles-messages.js/index.html.
//   CSRF for the POST calls here is handled centrally by the i18n.js fetch interceptor.

// ============================================================
// Notification Polyfill - ensures showNotification always works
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
        
        console.log('[follow-requests.js] Notification polyfill installed');
    }
})();

class FollowRequestsManager {
    constructor() {
        this.requests = [];
        this.refreshInterval = null;
        this.initialized = false;
    }

    // T11: Translation helper - uses i18n if available, falls back to default
    _t(key, fallback) {
        if (window.i18n && window.i18n.translate) {
            const translated = window.i18n.translate(key);
            if (translated && translated !== key) return translated;
        }
        // Also try window._t if available
        if (typeof window._t === 'function') {
            return window._t(key, fallback);
        }
        return fallback;
    }

    // A41: parse a backend timestamp as UTC. The API emits naive ISO datetimes with no
    // timezone suffix; `new Date(that)` would read them as LOCAL time. Append 'Z' only when
    // the string is a bare (offset-less) datetime, so values that already carry Z/±HH:MM or
    // are non-standard are left to the native parser. Idempotent and safe.
    _tsToDate(s) {
        if (s instanceof Date) return s;
        if (typeof s === 'string') {
            var v = s.trim();
            if (/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}(:\d{2}(\.\d+)?)?$/.test(v)) {
                return new Date(v.replace(' ', 'T') + 'Z');
            }
            return new Date(v);
        }
        return new Date(s);
    }

    // A41: HTML-escape helper for defense-in-depth on values placed into innerHTML.
    _escapeHtml(text) {
        if (text === null || text === undefined) return '';
        var d = document.createElement('div');
        d.textContent = String(text);
        return d.innerHTML;
    }

    async init() {
        if (this.initialized) return;

        await this.loadRequests();
        this.render();
        this.startAutoRefresh();
        this.initialized = true;
    }

    startAutoRefresh() {
        // Refresh every 30 seconds
        this.refreshInterval = setInterval(() => {
            this.loadRequests();
        }, 30000);
    }

    stopAutoRefresh() {
        if (this.refreshInterval) {
            clearInterval(this.refreshInterval);
            this.refreshInterval = null;
        }
    }

    async loadRequests() {
        try {
            const response = await fetch('/api/follow-requests/received', {
                credentials: 'include'
            });

            if (response.ok) {
                const data = await response.json();
                const oldCount = this.requests.length;
                this.requests = data.requests || [];

                // Show notification for new requests
                if (this.requests.length > oldCount && oldCount > 0) {
                    this.showNotification(this._t('msg.new_follow_request', 'New follow request received!'));
                }

                // Update UI
                this.updateBadge();
                if (document.getElementById('follow-requests-container')) {
                    this.render();
                }
            }
        } catch (error) {
            console.error('Error loading follow requests:', error);
        }
    }

    updateBadge() {
        // Update badge on main page
        const badge = document.getElementById('follow-requests-badge');
        if (badge) {
            if (this.requests.length > 0) {
                badge.textContent = this.requests.length;
                badge.style.display = 'inline-block';
            } else {
                badge.style.display = 'none';
            }
        }

        // Update badge in navigation
        const navBadge = document.querySelector('.nav-follow-badge');
        if (navBadge) {
            if (this.requests.length > 0) {
                navBadge.textContent = this.requests.length;
                navBadge.style.display = 'inline-block';
            } else {
                navBadge.style.display = 'none';
            }
        }
    }

    render() {
        const container = document.getElementById('follow-requests-container');
        if (!container) return;

        if (this.requests.length === 0) {
            container.innerHTML = `
                <div class="follow-requests-empty">
                    <div class="empty-icon">👥</div>
                    <h3>${this._t('connections.no_pending_requests', 'No pending follow requests')}</h3>
                    <p>${this._t('connections.pending_desc', "When someone wants to follow your wellness journey, you'll see their request here.")}</p>
                    <p class="hint">${this._t('connections.share_hint', 'Share your profile link to invite others to follow you!')}</p>
                </div>
            `;
            return;
        }

        container.innerHTML = `
            <div class="follow-requests-section">
                <div class="section-header">
                    <h2>${this._t('connections.requests', 'Follow Requests')} (${this.requests.length})</h2>
                    <p class="section-subtitle">${this._t('connections.privacy_choose', 'Choose what level of access to grant each person')}</p>
                </div>

                <div class="privacy-explanation">
                    <h4>${this._t('connections.privacy_explained', 'Privacy Levels Explained:')}</h4>
                    <div class="privacy-levels">
                        <div class="privacy-level">
                            <span class="privacy-badge public">${this._t('circles.public', 'Public')}</span>
                            <span>${this._t('connections.privacy_public_desc', 'Basic parameters only')}</span>
                        </div>
                        <div class="privacy-level">
                            <span class="privacy-badge class_b">${this._t('circles.class_b', 'Close Friends')}</span>
                            <span>${this._t('connections.privacy_classb_desc', 'More details for close friends')}</span>
                        </div>
                        <div class="privacy-level">
                            <span class="privacy-badge class_a">${this._t('circles.class_a', 'Family')}</span>
                            <span>${this._t('connections.privacy_classa_desc', 'Full access for family members')}</span>
                        </div>
                    </div>
                </div>

                <div class="follow-requests-list">
                    ${this.requests.map(request => this.renderRequest(request)).join('')}
                </div>
            </div>
        `;

        // Attach event listeners after rendering
        this.attachEventListeners();
    }

    renderRequest(request) {
        const timeAgo = this.formatTimeAgo(request.created_at);
        const firstLetter = this._escapeHtml((request.requester_name || 'U').charAt(0).toUpperCase());
        const safeName = this._escapeHtml(request.requester_name || 'Anonymous User');  // A41: XSS hardening

        return `
            <div class="follow-request-card" data-request-id="${request.id}">
                <div class="request-avatar">
                    <div class="avatar-circle" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                        ${firstLetter}
                    </div>
                </div>

                <div class="request-info">
                    <div class="request-name">${safeName}</div>
                    <div class="request-time">Requested ${timeAgo}</div>
                </div>

                <div class="request-controls">
                    <div class="privacy-selector-wrapper">
                        <label for="privacy-${request.id}">${this._t('connections.grant_access', 'Grant access:')}</label>
                        <select class="privacy-select" id="privacy-${request.id}" data-request-id="${request.id}">
                            <option value="public">${this._t('circles.public', 'Public Access')}</option>
                            <option value="class_b" selected>${this._t('circles.class_b', 'Close Friends')}</option>
                            <option value="class_a">${this._t('circles.class_a', 'Family')}</option>
                        </select>
                    </div>

                    <div class="request-actions">
                        <button class="btn-accept" data-request-id="${request.id}" onclick="followRequestsManager.acceptRequest(${request.id})">
                            ✓ ${this._t('connections.approve', 'Accept')}
                        </button>
                        <button class="btn-reject" data-request-id="${request.id}" onclick="followRequestsManager.rejectRequest(${request.id})">
                            ✗ ${this._t('connections.reject', 'Reject')}
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    formatTimeAgo(dateString) {
        const date = this._tsToDate(dateString);  // A41: parse backend naive-UTC as UTC
        const now = new Date();
        const seconds = Math.floor((now - date) / 1000);

        if (seconds < 60) return 'just now';

        const minutes = Math.floor(seconds / 60);
        if (minutes < 60) return `${minutes} minute${minutes !== 1 ? 's' : ''} ago`;

        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours} hour${hours !== 1 ? 's' : ''} ago`;

        const days = Math.floor(hours / 24);
        if (days < 7) return `${days} day${days !== 1 ? 's' : ''} ago`;

        if (days < 30) {
            const weeks = Math.floor(days / 7);
            return `${weeks} week${weeks !== 1 ? 's' : ''} ago`;
        }

        return date.toLocaleDateString();
    }

    attachEventListeners() {
        // Privacy selector change listeners
        document.querySelectorAll('.privacy-select').forEach(select => {
            select.addEventListener('change', (e) => {
                const requestId = e.target.dataset.requestId;
                console.log(`Privacy level changed to ${e.target.value} for request ${requestId}`);
            });
        });
    }

    async acceptRequest(requestId) {
        const privacySelect = document.querySelector(`#privacy-${requestId}`);
        const privacyLevel = privacySelect ? privacySelect.value : 'public';

        await this.respondToRequest(requestId, 'accept', privacyLevel);
    }

    async rejectRequest(requestId) {
        if (confirm(this._t('connections.confirm_reject', 'Are you sure you want to reject this follow request?'))) {
            await this.respondToRequest(requestId, 'reject');
        }
    }

    async respondToRequest(requestId, action, privacyLevel = 'public') {
        try {
            const response = await fetch(`/api/follow-requests/${requestId}/respond`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({
                    action: action,
                    privacy_level: privacyLevel
                })
            });

            if (response.ok) {
                // Animate card removal
                const card = document.querySelector(`[data-request-id="${requestId}"]`);
                if (card) {
                    card.style.animation = 'slideOut 0.3s ease';
                    setTimeout(() => {
                        // Reload requests after animation
                        this.loadRequests();
                    }, 300);
                }

                // Show success message
                const message = action === 'accept' ?
                    this._t('connections.request_accepted', 'Follow request accepted!') :
                    this._t('connections.request_rejected', 'Follow request rejected.');

                this.showMessage(message, 'success');
            } else {
                const error = await response.json();
                this.showMessage(error.error || this._t('msg.follow_failed', `Failed to ${action} request`), 'error');
            }
        } catch (error) {
            console.error(`Error ${action}ing follow request:`, error);
            this.showMessage(this._t('msg.follow_request_failed', `Failed to ${action} request. Please try again.`), 'error');
        }
    }

    showMessage(message, type = 'info') {
        if (typeof showSuccess === 'function' && type === 'success') {
            showSuccess(message);
        } else if (typeof showError === 'function' && type === 'error') {
            showError(message);
        } else if (typeof window.showNotification === 'function') {
            // Use toast notification polyfill
            window.showNotification(message, type);
        } else {
            // Last resort: console log (should never reach here with polyfill)
            console.log(`[${type.toUpperCase()}] ${message}`);
        }
    }

    showNotification(message) {
        // Browser notification if permitted
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('TheraSocial', {
                body: message,
                icon: '/static/img/icon.png'
            });
        } else {
            this.showMessage(message, 'info');
        }
    }

    // Send a follow request to another user
    async sendFollowRequest(targetUserId) {
        try {
            const response = await fetch('/api/follow-requests', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({
                    target_id: targetUserId
                })
            });

            if (response.ok) {
                this.showMessage(this._t('msg.follow_sent', 'Connection request sent!'), 'success');
                return true;
            } else {
                const error = await response.json();
                // T11: Translate known backend error messages
                let errorMsg = error.error || '';
                if (errorMsg === 'Request already pending') {
                    errorMsg = this._t('msg.request_already_pending', 'Connection request is already pending');
                } else {
                    errorMsg = errorMsg || this._t('msg.follow_request_failed', 'Failed to send follow request');
                }
                this.showMessage(errorMsg, 'error');
                return false;
            }
        } catch (error) {
            console.error('Error sending follow request:', error);
            this.showMessage(this._t('msg.follow_request_failed', 'Failed to send follow request. Please try again.'), 'error');
            return false;
        }
    }

    destroy() {
        this.stopAutoRefresh();
        this.initialized = false;
    }
}

// Create global instance
let followRequestsManager;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    followRequestsManager = new FollowRequestsManager();

    // Auto-initialize if container exists
    if (document.getElementById('follow-requests-container')) {
        followRequestsManager.init();
    } else if (document.getElementById('follow-requests-badge') || document.querySelector('.nav-follow-badge')) {   // DD15 (#P7): only when a badge exists to update
        // Still load for badge updates
        followRequestsManager.loadRequests();
    }
});

// Clean up on page unload
window.addEventListener('beforeunload', () => {
    if (followRequestsManager) {
        followRequestsManager.destroy();
    }
});

// Add animation styles
const followRequestStyles = document.createElement('style');
followRequestStyles.textContent = `
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
`;
document.head.appendChild(followRequestStyles);