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
// Version B222 (A32): no content change; ?v bumped B221->B222 in lockstep.
// Version B221 (A31): no content change; ?v bumped B220->B221 in lockstep.
// Version B220 (Rnd 6): no content change; ?v bumped B219->B220 in lockstep.
// Version B219 (F21 rev 5): no content change; ?v bumped B218->B219 in lockstep.
// Version B218 (F21 rev 4): no content change; ?v bumped B217->B218 in lockstep.
// Version B217 (F21 rev 3): no content change; ?v bumped B216->B217 in lockstep.
// Version B216 (F21 rev 2): no content change; ?v bumped B215->B216 in lockstep.
// Version B215 (F21): no content change; ?v bumped B214->B215 in lockstep.
// Version B214 (F18 rev 2): no content change; ?v bumped B213->B214 in lockstep.
// Version B213 (F18): no content change; ?v bumped B212->B213 in lockstep.
// Version B205 (F6): renamed the local translation helper t -> _profT (clashed with i18n.js).
// Profile Page JavaScript with Enhanced Fields, Modern Styling, and i18n support
// Version Lang - Verified fully translated with t() calls
// Add this to your existing profile page or create a new profile.html

// Use translation function helper
// B205 (F6, pre-existing bug): this was `const t = ...`, but i18n.js already declares a global
// `function t(...)`. Two global declarations of the same name are a SyntaxError, so the whole
// of profile.js was skipped and /profile rendered blank. Renamed to a local helper.
const _profT = (key) => window.i18n ? window.i18n.translate(key) : key;

// Profile HTML Structure (add to profile.html)
const profileHTML = `
<div class="profile-container">
    <style>
        .profile-container {
            max-width: 900px;
            margin: 0 auto;
            padding: 20px;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
        }

        .profile-header {
            text-align: center;
            margin-bottom: 40px;
            position: relative;
        }

        .profile-avatar {
            width: 120px;
            height: 120px;
            border-radius: 60px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 20px;
            font-size: 48px;
            color: white;
            box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
        }

        .profile-name {
            font-size: 2em;
            color: #2d3436;
            margin-bottom: 10px;
            font-weight: 600;
        }

        .profile-sections {
            display: grid;
            gap: 25px;
        }

        .profile-section {
            background: white;
            border-radius: 16px;
            padding: 0;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
            transition: all 0.3s ease;
            overflow: hidden;
        }

        .profile-section:hover {
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.12);
            transform: translateY(-2px);
        }

        .section-header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 15px 25px;
            font-size: 1.1em;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .section-icon {
            font-size: 1.2em;
        }

        .section-content {
            padding: 25px;
        }

        .profile-field {
            position: relative;
            margin-bottom: 20px;
        }

        .profile-input,
        .profile-textarea {
            width: 100%;
            padding: 12px 15px;
            border: 2px solid #e1e8ed;
            border-radius: 10px;
            font-size: 16px;
            transition: all 0.3s ease;
            background: #f8f9fa;
            font-family: inherit;
        }

        .profile-textarea {
            min-height: 100px;
            resize: vertical;
        }

        .profile-input:focus,
        .profile-textarea:focus {
            outline: none;
            border-color: #667eea;
            background: white;
            box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .profile-label {
            position: absolute;
            left: 15px;
            top: -10px;
            background: white;
            padding: 0 8px;
            color: #667eea;
            font-size: 14px;
            font-weight: 500;
            z-index: 1;
        }

        .character-count {
            position: absolute;
            right: 15px;
            bottom: -20px;
            font-size: 12px;
            color: #8898aa;
        }

        .profile-actions {
            display: flex;
            gap: 15px;
            justify-content: center;
            margin-top: 40px;
        }

        .btn-save,
        .btn-cancel {
            padding: 12px 40px;
            border: none;
            border-radius: 25px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
        }

        .btn-save {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
        }

        .btn-save:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(102, 126, 234, 0.5);
        }

        .btn-cancel {
            background: white;
            color: #667eea;
            border: 2px solid #667eea;
        }

        .btn-cancel:hover {
            background: #f8f9fa;
        }

        .interest-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-top: 10px;
        }

        .interest-tag {
            padding: 6px 15px;
            background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
            color: white;
            border-radius: 20px;
            font-size: 14px;
            cursor: pointer;
            transition: all 0.3s;
        }

        .interest-tag:hover {
            transform: scale(1.05);
        }

        .profile-completion {
            background: #f8f9fa;
            border-radius: 10px;
            padding: 20px;
            margin-bottom: 30px;
        }

        .completion-bar {
            width: 100%;
            height: 10px;
            background: #e1e8ed;
            border-radius: 5px;
            overflow: hidden;
            margin: 10px 0;
        }

        .completion-progress {
            height: 100%;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            transition: width 0.5s ease;
        }

        .completion-text {
            text-align: center;
            color: #667eea;
            font-weight: 600;
        }

        @media (max-width: 768px) {
            .profile-container {
                padding: 15px;
            }

            .profile-actions {
                flex-direction: column;
            }

            .btn-save,
            .btn-cancel {
                width: 100%;
            }
        }
    </style>

    <div class="profile-header">
        <div class="profile-avatar" id="profileAvatar">👤</div>
        <div class="profile-name" id="profileName">${_profT('profile.loading')}</div>
    </div>

    <div class="profile-completion">
        <div class="completion-text"><span data-i18n="profile.completion">${_profT('profile.completion')}</span> <span id="completionPercent">0%</span></div>
        <div class="completion-bar">
            <div class="completion-progress" id="completionBar" style="width: 0%"></div>
        </div>
    </div>

    <div class="profile-sections">
        <div class="profile-section">
            <div class="section-header">
                <span class="section-icon">📝</span>
                <span data-i18n="profile.about_me">${_profT('profile.about_me')}</span>
            </div>
            <div class="section-content">
                <div class="profile-field">
                    <label class="profile-label" data-i18n="profile.bio">${_profT('profile.bio')}</label>
                    <textarea class="profile-textarea" id="bio"
                              data-i18n-placeholder="profile.bio_placeholder"
                              placeholder="${_profT('profile.bio_placeholder')}" maxlength="500"></textarea>
                    <span class="character-count"><span id="bioCount">0</span> / 500</span>
                </div>
            </div>
        </div>

        <div class="profile-section">
            <div class="section-header">
                <span class="section-icon">💼</span>
                <span data-i18n="profile.professional">${_profT('profile.professional')}</span>
            </div>
            <div class="section-content">
                <div class="profile-field">
                    <label class="profile-label" data-i18n="profile.occupation">${_profT('profile.occupation')}</label>
                    <input type="text" class="profile-input" id="occupation"
                           data-i18n-placeholder="profile.occupation_placeholder"
                           placeholder="${_profT('profile.occupation_placeholder')}">
                </div>
            </div>
        </div>

        <div class="profile-section">
            <div class="section-header">
                <span class="section-icon">🎯</span>
                <span data-i18n="profile.goals_aspirations">${_profT('profile.goals_aspirations')}</span>
            </div>
            <div class="section-content">
                <div class="profile-field">
                    <label class="profile-label" data-i18n="profile.my_goals">${_profT('profile.my_goals')}</label>
                    <textarea class="profile-textarea" id="goals"
                              data-i18n-placeholder="profile.goals_placeholder"
                              placeholder="${_profT('profile.goals_placeholder')}" maxlength="300"></textarea>
                    <span class="character-count"><span id="goalsCount">0</span> / 300</span>
                </div>
            </div>
        </div>

        <div class="profile-section">
            <div class="section-header">
                <span class="section-icon">💫</span>
                <span data-i18n="profile.interests_hobbies">${_profT('profile.interests_hobbies')}</span>
            </div>
            <div class="section-content">
                <div class="profile-field">
                    <label class="profile-label" data-i18n="profile.interests">${_profT('profile.interests')}</label>
                    <textarea class="profile-textarea" id="interests"
                              data-i18n-placeholder="profile.interests_placeholder"
                              placeholder="${_profT('profile.interests_placeholder')}" maxlength="300"></textarea>
                    <span class="character-count"><span id="interestsCount">0</span> / 300</span>
                </div>

                <div class="profile-field" style="margin-top: 30px;">
                    <label class="profile-label" data-i18n="profile.favorite_hobbies">${_profT('profile.favorite_hobbies')}</label>
                    <textarea class="profile-textarea" id="favorite_hobbies"
                              data-i18n-placeholder="profile.hobbies_placeholder"
                              placeholder="${_profT('profile.hobbies_placeholder')}" maxlength="300"></textarea>
                    <span class="character-count"><span id="hobbiesCount">0</span> / 300</span>
                </div>
            </div>
        </div>
    </div>

    <div class="profile-actions">
        <button class="btn-save" onclick="saveProfile()" data-i18n="profile.save_changes">${_profT('profile.save_changes')}</button>
        <button class="btn-cancel" onclick="loadProfile()" data-i18n="profile.cancel">${_profT('profile.cancel')}</button>
    </div>
</div>
`;

// Profile JavaScript Functions
let profileData = {};

async function loadProfile() {
    try {
        const response = await fetch('/api/profile', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (response.ok) {
            profileData = await response.json();

            // Populate fields
            document.getElementById('bio').value = profileData.bio || '';
            document.getElementById('interests').value = profileData.interests || '';
            document.getElementById('occupation').value = profileData.occupation || '';
            document.getElementById('goals').value = profileData.goals || '';
            document.getElementById('favorite_hobbies').value = profileData.favorite_hobbies || '';

            // Update character counts
            updateCharacterCount('bio', 500);
            updateCharacterCount('goals', 300);
            updateCharacterCount('interests', 300);
            updateCharacterCount('favorite_hobbies', 300);

            // Update profile completion
            updateProfileCompletion();

            // Get user name (you may need to fetch this from your user endpoint)
            const userResponse = await fetch('/api/user/profile');
            if (userResponse.ok) {
                const userData = await userResponse.json();
                document.getElementById('profileName').textContent = userData.username || _profT('profile.loading');

                // Set avatar based on first letter
                const firstLetter = (userData.username || 'U')[0].toUpperCase();
                document.getElementById('profileAvatar').textContent = firstLetter;
            }
        }
    } catch (error) {
        console.error('Error loading profile:', error);
    }
}

async function saveProfile() {
    const profileData = {
        bio: document.getElementById('bio').value,
        interests: document.getElementById('interests').value,
        occupation: document.getElementById('occupation').value,
        goals: document.getElementById('goals').value,
        favorite_hobbies: document.getElementById('favorite_hobbies').value
    };

    try {
        const response = await fetch('/api/profile', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(profileData)
        });

        if (response.ok) {
            showNotification(_profT('profile.updated'), 'success');
            updateProfileCompletion();
        } else {
            showNotification(_profT('error.saving'), 'error');
        }
    } catch (error) {
        console.error('Error saving profile:', error);
        showNotification(_profT('error.saving'), 'error');
    }
}

function updateCharacterCount(fieldId, maxLength) {
    const field = document.getElementById(fieldId);
    const countElement = document.getElementById(fieldId + 'Count');

    if (!field || !countElement) return;

    const updateCount = () => {
        const length = field.value.length;
        countElement.textContent = length;

        // Change color as approaching limit
        if (length > maxLength * 0.9) {
            countElement.style.color = '#f5576c';
        } else if (length > maxLength * 0.7) {
            countElement.style.color = '#ffa500';
        } else {
            countElement.style.color = '#8898aa';
        }
    };

    field.addEventListener('input', updateCount);
    updateCount();
}

function updateProfileCompletion() {
    const fields = ['bio', 'interests', 'occupation', 'goals', 'favorite_hobbies'];
    let filledFields = 0;

    fields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field && field.value.trim().length > 0) {
            filledFields++;
        }
    });

    const percentage = Math.round((filledFields / fields.length) * 100);

    document.getElementById('completionPercent').textContent = percentage + '%';
    document.getElementById('completionBar').style.width = percentage + '%';
}

function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification ' + type;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#f5576c'};
        color: white;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Check if we're on the profile page
    if (document.getElementById('profileContainer')) {
        document.getElementById('profileContainer').innerHTML = profileHTML;
        loadProfile();
    }
});