// ==UserScript==
// @name         AI Chats - Timestamps
// @namespace    local.aichats.timestamps
// @version      1.7.0
// @description  Message timestamps for ChatGPT, Claude, Gemini, DeepSeek, Grok, Le Chat and AMBOSS
// @match        https://chatgpt.com/*
// @match        https://chat.openai.com/*
// @match        https://claude.ai/*
// @match        https://gemini.google.com/*
// @match        https://chat.deepseek.com/*
// @match        https://grok.com/*
// @match        https://chat.mistral.ai/*
// @match        https://chat.amboss.com/*
// @match        https://next.amboss.com/us/chat/*
// @icon         https://thumbs.dreamstime.com/b/smartwatch-chip-symbolizing-wearable-ai-technology-use-smartwatch-chip-symbolizing-wearable-ai-341124765.jpg
// @updateURL    https://raw.githubusercontent.com/salmanuc/ai-chat-timestamps/main/ai-chat-timestamps.user.js
// @downloadURL  https://raw.githubusercontent.com/salmanuc/ai-chat-timestamps/main/ai-chat-timestamps.user.js
// @run-at       document-start
// @grant        none
// @sandbox      raw
// @license      MIT
// ==/UserScript==

(() => {
    'use strict';

    // =========================================================
    // GLOBAL CONFIGURATION
    // =========================================================
    const GLOBAL_CONFIG = {
        timestampClass: 'chat-timestamp',

        timestampAtBottom: true, // true = bottom, false = top
        hideHeaderTime: true,    // AMBOSS only: hide the time next to the name

        // true = outside the message box (below the action buttons)
        // false = inside it (above the action buttons)
        // Only applies when timestampAtBottom is true
        // (Grok has no button row under prompts, so promptOutsideBox
        // has no effect there)
        promptOutsideBox: false,
        replyOutsideBox: false,

        // true = line up with the message text
        // false = far right (prompt) and far left (reply) of the chat area
        alignTimestamps: false,

        fontFamily: "ui-monospace, 'SF Mono', Monaco, monospace",
        fontSize: '11px',
        fontWeight: '400',
        fontStyle: 'normal',
        color: '#c8f7d5',

        padding: '0px',
        marginTop: '4px',
        marginBottom: '4px'
    };

    // =========================================================
    // ENABLE / DISABLE SITES
    // false = the script does nothing on that site
    // =========================================================
    const renderChatgpt = true;
    const renderClaude = true;
    const renderGemini = true;
    const renderDeepseek = true;
    const renderGrok = true;
    const renderMistral = true;
    const renderAmboss = true;

    // =========================================================
    // PER-SITE SWITCHES
    // true = use that site's custom settings below
    // false = use GLOBAL_CONFIG
    // =========================================================
    const chatgptCustomConfig = false;
    const claudeCustomConfig = false;
    const geminiCustomConfig = false;
    const deepseekCustomConfig = false;
    const grokCustomConfig = false;
    const mistralCustomConfig = false;
    const ambossCustomConfig = false;

    // =========================================================
    // PER-SITE CUSTOM SETTINGS
    // Set any value to inherit (no quotes) to use GLOBAL_CONFIG's value
    // Any line you delete falls back to GLOBAL_CONFIG
    // =========================================================
    const inherit = Symbol('inherit');

    const chatgptCustomSettings = {
        timestampAtBottom: inherit,
        promptOutsideBox: inherit,
        replyOutsideBox: inherit,
        alignTimestamps: inherit,
        fontFamily: inherit,
        fontSize: inherit,
        fontWeight: inherit,
        fontStyle: inherit,
        color: inherit,
        padding: inherit,
        marginTop: inherit,
        marginBottom: inherit
    };
    const claudeCustomSettings = {
        timestampAtBottom: inherit,
        promptOutsideBox: inherit,
        replyOutsideBox: inherit,
        alignTimestamps: inherit,
        fontFamily: inherit,
        fontSize: inherit,
        fontWeight: inherit,
        fontStyle: inherit,
        color: inherit,
        padding: inherit,
        marginTop: inherit,
        marginBottom: inherit
    };
    const geminiCustomSettings = {
        timestampAtBottom: inherit,
        promptOutsideBox: inherit,
        replyOutsideBox: inherit,
        alignTimestamps: inherit,
        fontFamily: inherit,
        fontSize: inherit,
        fontWeight: inherit,
        fontStyle: inherit,
        color: inherit,
        padding: inherit,
        marginTop: inherit,
        marginBottom: inherit
    };
    const deepseekCustomSettings = {
        timestampAtBottom: inherit,
        promptOutsideBox: inherit,
        replyOutsideBox: inherit,
        alignTimestamps: inherit,
        fontFamily: inherit,
        fontSize: inherit,
        fontWeight: inherit,
        fontStyle: inherit,
        color: inherit,
        padding: inherit,
        marginTop: inherit,
        marginBottom: inherit
    };
    const grokCustomSettings = {
        timestampAtBottom: inherit,
        replyOutsideBox: inherit,
        alignTimestamps: inherit,
        fontFamily: inherit,
        fontSize: inherit,
        fontWeight: inherit,
        fontStyle: inherit,
        color: inherit,
        padding: inherit,
        marginTop: inherit,
        marginBottom: inherit
    };
    const mistralCustomSettings = {
        timestampAtBottom: inherit,
        promptOutsideBox: inherit,
        replyOutsideBox: inherit,
        alignTimestamps: inherit,
        fontFamily: inherit,
        fontSize: inherit,
        fontWeight: inherit,
        fontStyle: inherit,
        color: inherit,
        padding: inherit,
        marginTop: inherit,
        marginBottom: inherit
    };
    const ambossCustomSettings = {
        timestampAtBottom: inherit,
        promptOutsideBox: inherit,
        replyOutsideBox: inherit,
        alignTimestamps: inherit,
        fontFamily: inherit,
        fontSize: inherit,
        fontWeight: inherit,
        fontStyle: inherit,
        color: inherit,
        padding: inherit,
        marginTop: inherit,
        marginBottom: inherit,
        hideHeaderTime: inherit
    };

    // =========================================================
    // CONFIG RESOLVER
    // =========================================================
    const SITE_CONFIGS = {
        chatgpt: [chatgptCustomConfig, chatgptCustomSettings],
        claude: [claudeCustomConfig, claudeCustomSettings],
        gemini: [geminiCustomConfig, geminiCustomSettings],
        deepseek: [deepseekCustomConfig, deepseekCustomSettings],
        grok: [grokCustomConfig, grokCustomSettings],
        mistral: [mistralCustomConfig, mistralCustomSettings],
        amboss: [ambossCustomConfig, ambossCustomSettings],
    };

    function resolveConfig(site, internal = {}) {
        const [useCustom, settings] = SITE_CONFIGS[site];

        const overrides = Object.entries(useCustom ? settings : {})
            .filter(([, value]) => value !== inherit);

        return { ...internal, ...GLOBAL_CONFIG, ...Object.fromEntries(overrides) };
    }

    // #########################################################
    // CHATGPT
    // #########################################################
    function chatgptSite() {

    // =========================================================
    // CONFIGURATION
    // =========================================================
    const CONFIG = resolveConfig('chatgpt', {
        messageSelector: '[data-chatgpt-search-unit-key][data-chatgpt-search-message-ids]',
        debug: false,
        netFallback: true,
        retryDelayMs: 3000,
        maxRetries: 5
    });

    const log = (...args) => {
        if (CONFIG.debug) console.log('[ChatGPT Timestamps]', ...args);
    };

    // =========================================================
    // STATE
    // =========================================================
    const messageMap = new Map(); // message id -> Date

    let currentSession = null;
    let busy = false;
    let pending = false;
    let refreshTimer = null;
    let retries = 0;
    let accessToken = null;

    const originalFetch = window.fetch;

    // =========================================================
    // STYLES
    // =========================================================
    function injectStyles() {
        if (document.getElementById('chatgpt-timestamp-styles')) return;

        const style = document.createElement('style');
        style.id = 'chatgpt-timestamp-styles';
        style.textContent = `
            .${CONFIG.timestampClass} {
                box-sizing: border-box !important;
                width: 100% !important;
                font-size: ${CONFIG.fontSize} !important;
                color: ${CONFIG.color} !important;
                font-family: ${CONFIG.fontFamily} !important;
                font-weight: ${CONFIG.fontWeight} !important;
                font-style: ${CONFIG.fontStyle} !important;
                padding: ${CONFIG.padding} !important;
                margin-top: ${CONFIG.marginTop} !important;
                margin-bottom: ${CONFIG.marginBottom} !important;
                display: block !important;
                line-height: 1.4 !important;
                text-align: ${CONFIG.textAlign} !important;
                user-select: text !important;
            }

            .${CONFIG.timestampClass}[data-role="prompt"] {
                align-self: stretch !important;
                text-align: right !important;
            }

            .${CONFIG.timestampClass}.pending {
                opacity: 0.55 !important;
            }
        `;

        (document.head || document.documentElement).appendChild(style);
    }

    // =========================================================
    // TIMESTAMP FORMATTING
    // =========================================================
    function formatDate(date) {
        const months = [
            'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
            'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
        ];
        const hours = date.getHours();
        const pad = n => String(n).padStart(2, '0');

        return `${months[date.getMonth()]} ${date.getDate()} ${date.getFullYear()} - ` +
            `${hours % 12 || 12}:${pad(date.getMinutes())}:${pad(date.getSeconds())} ` +
            `${hours >= 12 ? 'PM' : 'AM'}`;
    }

    // =========================================================
    // MESSAGE DATA
    // =========================================================
    function addMessage(message) {
        const seconds = Number(message?.create_time);

        if (!message?.id || !Number.isFinite(seconds) || seconds <= 0) {
            return false;
        }

        messageMap.set(message.id, new Date(seconds > 1e12 ? seconds : seconds * 1000));
        return true;
    }

    function ingestConversation(json) {
        const nodes = json?.mapping
            ? Object.values(json.mapping).map(node => node?.message)
            : json?.messages;

        if (!Array.isArray(nodes)) return 0;

        return nodes.filter(addMessage).length;
    }

    // =========================================================
    // CAPTURE APPLICATION REQUESTS
    // =========================================================
    const conversationUrl = /\/backend-api\/conversation\/[0-9a-f-]{36}(?:\?|$)/i;

    window.fetch = function (...args) {
        const input = args[0];
        const url = String(input?.url || input || '');

        // Reuse the app's own auth header for the fallback request
        try {
            if (url.includes('/backend-api/')) {
                const headers = new Headers(args[1]?.headers || input?.headers || {});
                const auth = headers.get('authorization');
                if (auth) accessToken = auth.replace(/^Bearer\s+/i, '');
            }
        } catch (error) {
            log('Header read failed:', error.message);
        }

        return originalFetch.apply(this, args).then(response => {
            if (response.ok && conversationUrl.test(url)) {
                response.clone().json()
                    .then(json => {
                        if (ingestConversation(json)) schedule();
                    })
                    .catch(() => {});
            }

            return response;
        });
    };

    // =========================================================
    // NETWORK FALLBACK
    // =========================================================
    async function getAccessToken() {
        if (accessToken) return accessToken;

        const response = await originalFetch('/api/auth/session', {
            credentials: 'include'
        });
        if (!response.ok) throw new Error(`Session HTTP ${response.status}`);

        accessToken = (await response.json())?.accessToken || null;
        return accessToken;
    }

    async function loadSession(sessionId) {
        if (!sessionId || !CONFIG.netFallback || busy) return;

        busy = true;

        try {
            const token = await getAccessToken();
            const response = await originalFetch(
                `/backend-api/conversation/${sessionId}`,
                {
                    credentials: 'include',
                    headers: token ? { authorization: `Bearer ${token}` } : {}
                }
            );

            if (response.status === 401) accessToken = null;
            if (!response.ok) throw new Error(`HTTP ${response.status}`);

            log(`Loaded ${ingestConversation(await response.json())} timestamps.`);
        } catch (error) {
            log('Loading failed:', error.message);
        } finally {
            busy = false;
            schedule();
        }
    }

    // Backs off so a missing message can't hammer the API
    function scheduleRefresh() {
        if (!CONFIG.netFallback || refreshTimer || busy) return;
        if (!currentSession || retries >= CONFIG.maxRetries) return;

        refreshTimer = setTimeout(() => {
            refreshTimer = null;
            retries++;
            loadSession(currentSession);
        }, CONFIG.retryDelayMs * 2 ** retries);
    }

    // =========================================================
    // RENDER
    // =========================================================
    const seenMissing = new Set();

    // Only the final reply block owns the turn's action row
    function findActions(node) {
        if (!node.hasAttribute('data-final-response')) return null;

        for (let el = node; el && !el.matches('[data-turn-key]'); el = el.parentElement) {
            for (let next = el.nextElementSibling; next; next = next.nextElementSibling) {
                if (next.matches('[class*="turn-action-control"]')) return next;
            }
        }

        return null;
    }

    function alignLine(element, isPrompt, anchor) {
        const side = isPrompt ? 'right' : 'left';
        const current = parseFloat(element.style.left) || 0;
        const rect = element.getBoundingClientRect();
        const padding = parseFloat(element.style.getPropertyValue(`padding-${side}`)) || 0;
        let shift = 0;
        let indent = 0;

        if (CONFIG.alignTimestamps) {
            const box = anchor?.getBoundingClientRect();
            if (!box?.width) return;
            // Measure from the unshifted position
            const edge = rect[side] - current;
            indent = Math.max(0, isPrompt ? edge - box.right : box.left - edge);
        } else {
            const area = element.closest('main')?.getBoundingClientRect();
            if (!area?.width) return;
            const goal = isPrompt ? area.right - 16 : area.left + 16;
            shift = current + goal - rect[side];
        }

        if (Math.abs(shift - current) < 1 && Math.abs(indent - padding) < 1) return;

        element.style.setProperty('position', 'relative', 'important');
        element.style.setProperty('left', `${Math.round(shift)}px`, 'important');
        element.style.setProperty(`padding-${side}`, `${Math.round(indent)}px`, 'important');
    }

    function renderMessage(node) {
        // One block can hold several server messages; show the latest
        const id = node.getAttribute('data-chatgpt-search-message-ids').trim();
        const dates = id.split(/\s+/)
            .map(key => messageMap.get(key))
            .filter(Boolean);
        const date = dates.length ? new Date(Math.max(...dates)) : null;
        const unit = node.getAttribute('data-chatgpt-search-unit-key');
        const isPrompt = unit.endsWith(':user');
        const outside = CONFIG.timestampAtBottom &&
            (isPrompt ? CONFIG.promptOutsideBox : CONFIG.replyOutsideBox);

        // The line may live outside the block, so look it up by unit key
        let element = document.querySelector(
            `.${CONFIG.timestampClass}[data-for="${CSS.escape(unit)}"]`
        );

        if (!element) {
            element = document.createElement('div');
            element.className = CONFIG.timestampClass;
            element.dataset.for = unit;
            element.dataset.role = isPrompt ? 'prompt' : 'reply';
        }

        const text = date ? formatDate(date) : 'Loading timestamp…';

        // Only write on change, otherwise the MutationObserver loops
        if (element.textContent !== text) element.textContent = text;
        element.classList.toggle('pending', !date);
        if (date) element.title = date.toLocaleString();

        const edge = CONFIG.timestampAtBottom
            ? node.lastElementChild
            : node.firstElementChild;

        // Prompts: sit between the bubble and its action buttons
        let anchor = CONFIG.timestampAtBottom && !outside
            ? node.querySelector('[data-user-message-bubble]')
            : null;

        // Replies: the action buttons follow the block, so go after them
        const actions = outside && !isPrompt ? findActions(node) : null;

        if (actions) {
            if (actions.nextElementSibling !== element) actions.after(element);
        } else if (anchor) {
            const isLast = el => !el.nextElementSibling ||
                (el.nextElementSibling === element && !element.nextElementSibling);

            while (anchor.parentElement !== node && isLast(anchor)) {
                anchor = anchor.parentElement;
            }

            if (anchor.nextElementSibling !== element) anchor.after(element);
        } else if (element.parentElement !== node || element !== edge) {
            if (CONFIG.timestampAtBottom) node.appendChild(element);
            else node.insertBefore(element, node.firstChild);
        }

        alignLine(element, isPrompt,
            isPrompt ? node.querySelector('[data-user-message-bubble]') : node);

        if (!date) {
            if (!seenMissing.has(id)) {
                seenMissing.add(id);
                retries = 0; // a new message gets a fresh retry budget
            }
            scheduleRefresh();
        }
    }

    function schedule() {
        if (pending) return;
        pending = true;

        requestAnimationFrame(() => {
            pending = false;
            checkSession();

            // Drop lines whose message block has been unmounted
            document.querySelectorAll(`.${CONFIG.timestampClass}`).forEach(line => {
                const owner = `[data-chatgpt-search-unit-key="${CSS.escape(line.dataset.for)}"]`;
                if (!document.querySelector(owner)) line.remove();
            });

            document.querySelectorAll(CONFIG.messageSelector).forEach(renderMessage);
        });
    }

    // =========================================================
    // CONVERSATION NAVIGATION
    // =========================================================
    function getSessionId() {
        const match = location.pathname.match(/\/c\/([0-9a-f-]{36})/i);
        return match ? match[1] : null;
    }

    function checkSession() {
        const sessionId = getSessionId();
        if (sessionId === currentSession) return;

        currentSession = sessionId;
        retries = 0;
        seenMissing.clear();
        clearTimeout(refreshTimer);
        refreshTimer = null;

        // Give the app's own request a moment before using the fallback
        if (sessionId) scheduleRefresh();
        schedule();
    }

    // =========================================================
    // INITIALIZATION
    // =========================================================
    function start() {
        if (!document.body) {
            requestAnimationFrame(start);
            return;
        }

        injectStyles();
        new MutationObserver(schedule).observe(document.body, {
            childList: true,
            subtree: true
        });
        window.addEventListener('popstate', schedule);
        window.addEventListener('resize', schedule);
        setInterval(schedule, 2000);
        schedule();

        console.info('[ChatGPT Timestamps] Initialized.');
    }

    start();
    }

    // #########################################################
    // CLAUDE
    // #########################################################
    function claudeSite() {

    // =========================================================
    // CONFIGURATION
    // =========================================================
    const CONFIG = resolveConfig('claude', {
        userSelector: '[data-testid="user-message"]',
        assistantSelector: '[data-testid="assistant-message"]'
    });

    let messageData = [];
    let fetchTimer = null;
    let processTimer = null;
    let observer = null;
    let currentConversationId = null;

    const MESSAGE_SELECTOR =
        `${CONFIG.userSelector}, ${CONFIG.assistantSelector}`;

    // Action rows can render after their message
    const WATCH_SELECTOR = `${MESSAGE_SELECTOR}, ` +
        '[data-testid="user-message-actions"], [data-testid="message-actions"]';

    // =========================================================
    // CONVERSATION ID
    // =========================================================
    function getConversationId() {
        return location.pathname.match(/\/chat\/([a-zA-Z0-9_-]+)/)?.[1] || null;
    }

    // =========================================================
    // TIMESTAMP FORMATTING
    // =========================================================
    function formatDate(value) {
        const date = new Date(value);

        if (Number.isNaN(date.getTime())) return null;

        const months = [
            'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
            'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
        ];

        const hours = date.getHours();
        const time12 = hours % 12 || 12;
        const pad = n => String(n).padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';

        return `${months[date.getMonth()]} ${date.getDate()} ${date.getFullYear()} - ` +
            `${time12}:${pad(date.getMinutes())}:${pad(date.getSeconds())} ${ampm}`;
    }

    // =========================================================
    // STYLES
    // =========================================================
    function injectStyles() {
        if (document.getElementById('claude-timestamp-styles')) return;

        const style = document.createElement('style');
        style.id = 'claude-timestamp-styles';

        style.textContent = `
            .${CONFIG.timestampClass} {
                display: block !important;
                box-sizing: border-box !important;
                width: 100% !important;
                padding: ${CONFIG.padding} !important;
                margin-top: ${CONFIG.timestampAtBottom ? CONFIG.marginTop : '0'} !important;
                margin-bottom: ${CONFIG.timestampAtBottom ? '0' : CONFIG.marginBottom} !important;

                font-family: ${CONFIG.fontFamily} !important;
                font-size: ${CONFIG.fontSize} !important;
                font-weight: ${CONFIG.fontWeight} !important;
                font-style: ${CONFIG.fontStyle} !important;
                line-height: 1.4 !important;

                color: ${CONFIG.color} !important;
                opacity: 1 !important;
                text-align: left !important;
                white-space: nowrap !important;
                user-select: text !important;
            }
        `;

        style.textContent += `
            .${CONFIG.timestampClass}[data-role="user"] {
                align-self: stretch !important;
                text-align: right !important;
            }
        `;

        document.head.appendChild(style);
    }

    // =========================================================
    // ORGANIZATION IDS
    // =========================================================
    async function getOrganizationIds() {
        const ids = [];

        const cookie = document.cookie.match(/lastActiveOrg=([^;]+)/);

        if (cookie) {
            ids.push(decodeURIComponent(cookie[1]));
        }

        try {
            const response = await fetch('/api/organizations', {
                credentials: 'include'
            });

            if (response.ok) {
                const organizations = await response.json();

                for (const org of organizations) {
                    if (org.uuid && !ids.includes(org.uuid)) {
                        ids.push(org.uuid);
                    }
                }
            }
        } catch (error) {
            console.warn('[Claude Timestamps] Organization lookup failed:', error);
        }

        return ids;
    }

    // =========================================================
    // TEXT EXTRACTION
    // =========================================================
    function normalizeText(text) {
        return String(text || '')
            .replace(/\s+/g, ' ')
            .trim()
            .toLowerCase();
    }

    function extractText(message) {
        let text = '';

        if (Array.isArray(message.content)) {
            text = message.content
                .filter(block => block.type === 'text' && block.text)
                .map(block => block.text)
                .join('\n');
        }

        if (!text && typeof message.text === 'string') {
            text = message.text;
        }

        return normalizeText(text);
    }

    // =========================================================
    // FETCH ORIGINAL CONVERSATION HISTORY
    // =========================================================
    async function fetchConversation() {
        const conversationId = getConversationId();

        if (!conversationId) return [];

        const organizationIds = await getOrganizationIds();

        let data = null;
        let lastError = 'Conversation not found';

        for (const orgId of organizationIds) {
            const url =
                `/api/organizations/${orgId}/chat_conversations/` +
                `${conversationId}?tree=True&rendering_mode=raw`;

            try {
                const response = await fetch(url, {
                    credentials: 'include'
                });

                if (response.ok) {
                    data = await response.json();
                    break;
                }

                lastError = `HTTP ${response.status}`;
            } catch (error) {
                lastError = error.message;
            }
        }

        if (!data) {
            throw new Error(`Could not load conversation: ${lastError}`);
        }

        if (!Array.isArray(data.chat_messages)) {
            throw new Error('Claude API returned no chat_messages array.');
        }

        // Preserve API order; exclude hidden tool/system messages.
        return data.chat_messages
            .filter(message =>
                message.sender === 'human' ||
                message.sender === 'assistant'
            )
            .map(message => ({
                id: message.uuid,
                role: message.sender === 'human' ? 'user' : 'assistant',
                text: extractText(message),
                timestamp: message.created_at
                    ? Date.parse(message.created_at)
                    : NaN
            }))
            .filter(message =>
                message.id &&
                message.text &&
                Number.isFinite(message.timestamp)
            );
    }

    // =========================================================
    // DOM MESSAGE HELPERS
    // =========================================================
    function getDomMessages() {
        return Array.from(document.querySelectorAll(MESSAGE_SELECTOR))
            .map(element => {
                // Exclude our own timestamp from subsequent matching.
                const clone = element.cloneNode(true);

                clone.querySelectorAll(
                    `.${CONFIG.timestampClass}`
                ).forEach(timestamp => timestamp.remove());

                return {
                    element,
                    role: element.matches(CONFIG.userSelector)
                        ? 'user'
                        : 'assistant',
                    text: normalizeText(clone.innerText)
                };
            });
    }

    // =========================================================
    // MESSAGE MATCHING
    // Handles extra DOM text from artifact cards and other
    // non-text content inside assistant responses.
    // =========================================================
    function calculateMatchScore(apiText, domText) {
        if (!apiText || !domText) return 0;

        if (apiText === domText) return 1;

        if (apiText.includes(domText) || domText.includes(apiText)) {
            return 0.95;
        }

        const apiWords = new Set(apiText.split(' '));
        const domWords = new Set(domText.split(' '));

        let shared = 0;

        for (const word of apiWords) {
            if (word.length > 2 && domWords.has(word)) {
                shared++;
            }
        }

        const smallerSize = Math.min(apiWords.size, domWords.size);

        if (!smallerSize) return 0;

        return shared / smallerSize;
    }

    function findMatchingMessage(dom, used, startIndex) {
        let bestMatch = null;

        for (let i = startIndex; i < messageData.length; i++) {
            const message = messageData[i];

            if (used.has(i) || message.role !== dom.role) continue;

            const score = calculateMatchScore(message.text, dom.text);

            if (score < 0.45) continue;

            if (!bestMatch || score > bestMatch.score) {
                bestMatch = {
                    index: i,
                    message,
                    score
                };
            }

            if (score === 1) break;
        }

        return bestMatch;
    }

    // =========================================================
    // INSERT TIMESTAMP
    // =========================================================
    // The block that holds both the message and its action buttons
    function getRoot(element) {
        return element.closest('[data-cds="UserMessage"]') || element;
    }

    // Moves the line only when it is out of place, so it is safe to repeat
    function insertTimestamp(element, timestamp, role) {
        const root = getRoot(element);

        if (!CONFIG.timestampAtBottom) {
            if (root.firstElementChild !== timestamp) root.prepend(timestamp);
            return;
        }

        let actions = root.querySelector(
            role === 'user'
                ? '[data-testid="user-message-actions"]'
                : '[data-testid="message-actions"]'
        );

        if (!actions) {
            if (root.lastElementChild !== timestamp) root.appendChild(timestamp);
            return;
        }

        // Replies wrap the button row; step up to the message's direct child
        while (actions.parentElement !== root) actions = actions.parentElement;

        const outside = role === 'user'
            ? CONFIG.promptOutsideBox
            : CONFIG.replyOutsideBox;

        if (outside) {
            if (actions.nextElementSibling !== timestamp) actions.after(timestamp);
        } else if (actions.previousElementSibling !== timestamp) {
            actions.before(timestamp);
        }
    }

    function alignLine(element, isPrompt, anchor) {
        const side = isPrompt ? 'right' : 'left';
        const current = parseFloat(element.style.left) || 0;
        const rect = element.getBoundingClientRect();
        const padding = parseFloat(element.style.getPropertyValue(`padding-${side}`)) || 0;
        let shift = 0;
        let indent = 0;

        if (CONFIG.alignTimestamps) {
            const box = anchor?.getBoundingClientRect();
            if (!box?.width) return;
            // Measure from the unshifted position
            const edge = rect[side] - current;
            indent = Math.max(0, isPrompt ? edge - box.right : box.left - edge);
        } else {
            const area = element.closest('main')?.getBoundingClientRect();
            if (!area?.width) return;
            const goal = isPrompt ? area.right - 16 : area.left + 16;
            shift = current + goal - rect[side];
        }

        if (Math.abs(shift - current) < 1 && Math.abs(indent - padding) < 1) return;

        element.style.setProperty('position', 'relative', 'important');
        element.style.setProperty('left', `${Math.round(shift)}px`, 'important');
        element.style.setProperty(`padding-${side}`, `${Math.round(indent)}px`, 'important');
    }

    function alignAll() {
        document.querySelectorAll(`.${CONFIG.timestampClass}`).forEach(element => {
            const isPrompt = element.dataset.role === 'user';
            const root = element.closest(
                isPrompt ? '[data-cds="UserMessage"]' : CONFIG.assistantSelector
            );
            const anchor = isPrompt
                ? root?.querySelector(CONFIG.userSelector)
                    ?.closest('[class*="group/bubble"]')
                : root;

            alignLine(element, isPrompt, anchor);
        });
    }

    // =========================================================
    // MATCH API MESSAGES TO DOM MESSAGES
    // =========================================================
    function matchMessages() {
        const domMessages = getDomMessages();
        const used = new Set();
        let searchFrom = 0;

        for (const dom of domMessages) {
            const existing = getRoot(dom.element).querySelector(
                `.${CONFIG.timestampClass}`
            );

            const match = findMatchingMessage(dom, used, searchFrom);

            if (!match) continue;

            used.add(match.index);
            searchFrom = match.index + 1;

            const formatted = formatDate(match.message.timestamp);

            if (!formatted) continue;

            if (existing && existing.dataset.messageId === match.message.id) {
                insertTimestamp(dom.element, existing, dom.role);
                continue;
            }

            existing?.remove();

            const timestamp = document.createElement('div');

            timestamp.className = CONFIG.timestampClass;
            timestamp.dataset.messageId = match.message.id;
            timestamp.dataset.role = dom.role;
            timestamp.textContent = formatted;

            insertTimestamp(dom.element, timestamp, dom.role);
        }

        alignAll();
    }

    // =========================================================
    // LOAD AND DISPLAY
    // =========================================================
    async function loadTimestamps() {
        const conversationId = getConversationId();

        if (!conversationId) return;

        currentConversationId = conversationId;
        messageData = [];

        document.querySelectorAll(
            `.${CONFIG.timestampClass}`
        ).forEach(element => element.remove());

        try {
            const data = await fetchConversation();

            if (conversationId !== getConversationId()) return;

            messageData = data;
            matchMessages();

            console.info(
                `[Claude Timestamps] Loaded ${messageData.length} messages.`
            );
        } catch (error) {
            console.error('[Claude Timestamps]', error);
        }
    }

    // =========================================================
    // SCHEDULING
    // =========================================================
    function scheduleProcessing() {
        clearTimeout(processTimer);

        processTimer = setTimeout(() => {
            if (messageData.length) {
                matchMessages();
            }
        }, 500);
    }

    function scheduleFetch() {
        clearTimeout(fetchTimer);

        fetchTimer = setTimeout(loadTimestamps, 300);
    }

    // =========================================================
    // DOM OBSERVER AND NAVIGATION
    // =========================================================
    function setupObserver() {
        observer = new MutationObserver(mutations => {
            if (location.href !== observer.lastUrl) {
                observer.lastUrl = location.href;
                scheduleFetch();
                return;
            }

            const hasNewMessages = mutations.some(mutation =>
                Array.from(mutation.addedNodes).some(node =>
                    node.nodeType === Node.ELEMENT_NODE &&
                    (
                        node.matches?.(WATCH_SELECTOR) ||
                        node.querySelector?.(WATCH_SELECTOR)
                    )
                )
            );

            if (hasNewMessages) {
                scheduleProcessing();
            }
        });

        observer.lastUrl = location.href;

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    // =========================================================
    // INITIALIZATION
    // =========================================================
    function init() {
        injectStyles();
        setupObserver();
        loadTimestamps();

        window.addEventListener('popstate', scheduleFetch);
        // Layout can shift without new messages (window or sidebar resize)
        window.addEventListener('resize', alignAll);
        setInterval(alignAll, 1000);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
    }

    // #########################################################
    // GEMINI
    // #########################################################
    function geminiSite() {

    // =========================================================
    // CONFIGURATION
    // =========================================================
    const CONFIG = resolveConfig('gemini', {
        containerSelector: '.conversation-container[id]',
        userSelector: 'user-query',
        assistantSelector: 'model-response'
    });

    const timestampMap = new Map();
    let pending = false;

    // =========================================================
    // STYLES
    // =========================================================
    const style = document.createElement('style');

    function injectStyles() {
        if (document.getElementById('gemini-timestamp-styles')) return;

        style.id = 'gemini-timestamp-styles';

        style.textContent = `
            .${CONFIG.timestampClass} {
                display: block !important;
                align-self: stretch !important;
                width: 100% !important;
                box-sizing: border-box !important;
                padding: ${CONFIG.padding} !important;
                margin-top: ${CONFIG.marginTop} !important;
                margin-bottom: ${CONFIG.marginBottom} !important;
                color: ${CONFIG.color} !important;
                font-family: ${CONFIG.fontFamily} !important;
                font-size: ${CONFIG.fontSize} !important;
                font-weight: ${CONFIG.fontWeight} !important;
                font-style: ${CONFIG.fontStyle} !important;
                line-height: 1.4 !important;
                opacity: 1 !important;
                user-select: text !important;
                pointer-events: auto !important;
            }

            .${CONFIG.timestampClass}.user {
                text-align: right !important;
            }

            .${CONFIG.timestampClass}.assistant {
                text-align: left !important;
            }
        `;

        (document.head || document.documentElement).appendChild(style);
    }

    // =========================================================
    // TIMESTAMP FORMATTING
    // =========================================================
    function formatTimestamp(seconds) {
        const date = new Date(seconds * 1000);

        if (!Number.isFinite(date.getTime())) return null;

        const months = [
            'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
            'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
        ];

        const pad = value => String(value).padStart(2, '0');
        const hours = date.getHours();
        const hour12 = hours % 12 || 12;
        const ampm = hours >= 12 ? 'PM' : 'AM';

        return `${months[date.getMonth()]} ${date.getDate()} ${date.getFullYear()} - ` +
            `${hour12}:${pad(date.getMinutes())}:${pad(date.getSeconds())} ${ampm}`;
    }

    // =========================================================
    // RECEIVE EXTRACTED TIMESTAMPS
    // =========================================================
    window.addEventListener('gemini-timestamp-extracted', event => {
        if (typeof event.detail !== 'string') return;

        let turns;

        try {
            turns = JSON.parse(event.detail);
        } catch {
            return;
        }

        if (!Array.isArray(turns)) return;

        for (const turn of turns) {
            if (!Array.isArray(turn)) continue;

            const [id, seconds] = turn;

            if (
                typeof id === 'string' &&
                /^[a-f0-9]+$/i.test(id) &&
                Number.isInteger(seconds) &&
                seconds >= 1000000000 &&
                seconds <= 253402300799
            ) {
                timestampMap.set(id, seconds);
            }
        }

        scheduleRender();
    });

    // =========================================================
    // INSERT TIMESTAMP
    // =========================================================
    // Moves the line only when it is out of place, so it is safe to repeat
    function placeTimestamp(target, element, role) {
        if (!CONFIG.timestampAtBottom) {
            if (target.previousElementSibling !== element) target.before(element);
            return;
        }

        const actions = target.querySelector(
            role === 'user'
                ? '.luminous-actions-container'
                : '.response-container-footer'
        );

        if (!actions) {
            if (target.nextElementSibling !== element) target.after(element);
            return;
        }

        const outside = role === 'user'
            ? CONFIG.promptOutsideBox
            : CONFIG.replyOutsideBox;

        if (outside) {
            if (actions.nextElementSibling !== element) actions.after(element);
        } else if (actions.previousElementSibling !== element) {
            actions.before(element);
        }
    }

    // The prompt's own box is narrow, so shift the line out to the same
    // right edge that the full-width reply area uses
    function pushToEdge(container, element) {
        const area = [...container.querySelectorAll('model-response message-content')]
            .find(node => node.getBoundingClientRect().width > 0) || container;
        const current = parseFloat(element.style.left) || 0;
        const shift = Math.round(current +
            area.getBoundingClientRect().right -
            element.getBoundingClientRect().right);

        element.style.setProperty('position', 'relative', 'important');
        element.style.setProperty('left', `${shift}px`, 'important');
    }

    // Indent replies to the button footer (message-content spans the full width,
    // so it can't be used), and prompts to the bubble's right edge
    function alignWithText(target, element, role) {
        const isPrompt = role === 'user';

        if (!CONFIG.alignTimestamps) {
            if (isPrompt) pushToEdge(target.parentElement, element);
            return;
        }

        // Skip hidden copies (such as collapsed thoughts), which measure as zero
        const anchor = [...target.querySelectorAll(
            isPrompt ? '.user-query-bubble-with-background' : '.response-container-footer'
        )].filter(node => node.getBoundingClientRect().width > 0).pop();
        if (!anchor) return;

        const outer = element.getBoundingClientRect();
        const inner = anchor.getBoundingClientRect();
        const indent = Math.max(0, Math.round(
            isPrompt ? outer.right - inner.right : inner.left - outer.left
        ));

        element.style.setProperty(
            isPrompt ? 'padding-right' : 'padding-left',
            `${indent}px`,
            'important'
        );
    }

    function renderTimestamp(container, target, seconds, role) {
        if (!target) return;

        const formatted = formatTimestamp(seconds);

        if (!formatted) return;

        const date = new Date(seconds * 1000);
        const element = container.querySelector(
            `.${CONFIG.timestampClass}.${role}`
        ) || document.createElement('time');

        // Write only on change to avoid retriggering the observer
        if (element.dataset.timestamp !== String(seconds)) {
            element.className = `${CONFIG.timestampClass} ${role}`;
            element.dataset.timestamp = String(seconds);
            element.dateTime = date.toISOString();
            element.title = date.toLocaleString();
            element.textContent = formatted;
        }

        placeTimestamp(target, element, role);

        alignWithText(target, element, role);
    }

    // =========================================================
    // PROCESS CONVERSATIONS
    // =========================================================
    function processContainers() {
        document.querySelectorAll(CONFIG.containerSelector).forEach(container => {
            const seconds = timestampMap.get(container.id);

            for (const [selector, role] of [
                [CONFIG.userSelector, 'user'],
                [CONFIG.assistantSelector, 'assistant']
            ]) {
                if (seconds != null) {
                    renderTimestamp(
                        container, container.querySelector(selector), seconds, role
                    );
                } else {
                    container.querySelector(`.${CONFIG.timestampClass}.${role}`)
                        ?.remove();
                }
            }
        });
    }

    // =========================================================
    // SCHEDULE RENDERING
    // =========================================================
    function scheduleRender() {
        if (pending) return;

        pending = true;

        requestAnimationFrame(() => {
            pending = false;
            processContainers();
        });
    }

    // =========================================================
    // MAIN-WORLD TIMESTAMP EXTRACTION
    // =========================================================
    const originalParse = JSON.parse;

    function isTimestamp(value) {
        return Array.isArray(value) &&
            value.length === 2 &&
            Number.isInteger(value[0]) &&
            value[0] >= 1000000000 &&
            value[0] <= 253402300799 &&
            Number.isInteger(value[1]) &&
            value[1] >= 0 &&
            value[1] < 1000000000;
    }

    function collectTimestamps(data) {
        const stack = [data];
        const turns = [];

        while (stack.length) {
            const row = stack.pop();

            if (!Array.isArray(row)) continue;

            if (
                Array.isArray(row[0]) &&
                typeof row[0][0] === 'string' &&
                typeof row[0][1] === 'string' &&
                /^c_[\da-f]+$/i.test(row[0][0]) &&
                /^r_[\da-f]+$/i.test(row[0][1])
            ) {
                const legacy = isTimestamp(row[4])
                    ? []
                    : row.slice(-3).filter(isTimestamp);

                const stamp = isTimestamp(row[4])
                    ? row[4]
                    : legacy.length === 1 ? legacy[0] : null;

                if (stamp) {
                    turns.push([
                        row[0][1].slice(2),
                        stamp[0]
                    ]);
                }
            }

            for (const child of row) {
                if (Array.isArray(child)) {
                    stack.push(child);
                }
            }
        }

        if (turns.length) {
            window.dispatchEvent(new CustomEvent(
                'gemini-timestamp-extracted',
                { detail: JSON.stringify(turns) }
            ));
        }
    }

    JSON.parse = function (...args) {
        const result = originalParse.apply(this, args);

        if (
            Array.isArray(result) &&
            typeof args[1] !== 'function'
        ) {
            collectTimestamps(result);
        }

        return result;
    };

    // =========================================================
    // INITIAL GEMINI HISTORY
    // =========================================================
    function wrapCallback(callback) {
        if (typeof callback !== 'function') return callback;

        return function (...args) {
            if (Array.isArray(args[0]?.data)) {
                collectTimestamps(args[0].data);
            }

            return callback.apply(this, args);
        };
    }

    let callback = wrapCallback(window.AF_initDataCallback);

    try {
        Object.defineProperty(window, 'AF_initDataCallback', {
            configurable: true,

            get: () => callback,

            set: value => {
                callback = wrapCallback(value);
            }
        });
    } catch {
        // JSON history interception remains available.
    }

    // =========================================================
    // INITIALIZATION
    // =========================================================
    function start() {
        injectStyles();

        new MutationObserver(scheduleRender).observe(document, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['id']
        });

        // Layout can shift without adding nodes (window or sidebar resize)
        window.addEventListener('resize', scheduleRender);
        setInterval(scheduleRender, 1000);

        scheduleRender();

        console.info('[Gemini Timestamps] Initialized.');
    }

    if (document.documentElement) {
        start();
    } else {
        new MutationObserver((_, observer) => {
            if (!document.documentElement) return;

            observer.disconnect();
            start();
        }).observe(document, { childList: true });
    }
    }

    // #########################################################
    // DEEPSEEK
    // #########################################################
    function deepseekSite() {

    // =========================================================
    // CONFIGURATION
    // =========================================================
    const CONFIG = resolveConfig('deepseek', {
        rowSelector: '[data-virtual-list-item-key]',
        debug: false,
        DB_NAME: 'deepseek-chat',
        DB_VERSION: 1,
        STORE: 'history-message',
        netFallback: true
    });

    const log = (...args) => {
        if (CONFIG.debug) console.log('[DeepSeek Timestamps]', ...args);
    };

    const info = (...args) => {
        console.info('[DeepSeek Timestamps]', ...args);
    };

    // =========================================================
    // STYLES
    // =========================================================
    const style = document.createElement('style');

    function injectStyles() {
        if (document.getElementById('deepseek-timestamp-styles')) return;

        style.id = 'deepseek-timestamp-styles';

        style.textContent = `
            .${CONFIG.timestampClass} {
                box-sizing: border-box !important;
                font-size: ${CONFIG.fontSize} !important;
                color: ${CONFIG.color} !important;
                font-family: ${CONFIG.fontFamily} !important;
                font-weight: ${CONFIG.fontWeight} !important;
                font-style: ${CONFIG.fontStyle} !important;
                padding: ${CONFIG.padding} !important;
                margin-top: ${CONFIG.marginTop} !important;
                margin-bottom: ${CONFIG.marginBottom} !important;
                display: block !important;
                line-height: 1.4 !important;
                text-align: left !important;
                align-self: stretch !important;
                opacity: 1 !important;
                user-select: text !important;
                pointer-events: auto !important;
            }

            .${CONFIG.timestampClass}[data-role="prompt"] {
                text-align: right !important;
            }

            .${CONFIG.timestampClass}.pending {
                opacity: 0.55 !important;
            }
        `;

        (document.head || document.documentElement).appendChild(style);
    }

    // =========================================================
    // TIMESTAMP FORMATTING
    // =========================================================
    function formatDate(date) {
        if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
            return null;
        }

        const months = [
            'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
            'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
        ];

        const hours = date.getHours();
        const time12 = hours % 12 || 12;
        const pad = n => String(n).padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';

        return `${months[date.getMonth()]} ${date.getDate()} ${date.getFullYear()} - ` +
            `${time12}:${pad(date.getMinutes())}:${pad(date.getSeconds())} ${ampm}`;
    }

    // =========================================================
    // TIMESTAMP CONVERSION
    // =========================================================
    function toMilliseconds(value) {
        if (typeof value === 'number' && Number.isFinite(value)) {
            return value > 1e12 ? value : value * 1000;
        }

        if (typeof value === 'string' && /^\d+(\.\d+)?$/.test(value.trim())) {
            const number = Number(value.trim());
            return number > 1e12 ? number : number * 1000;
        }

        return 0;
    }

    // =========================================================
    // STATE
    // =========================================================
    const messageMap = new Map();

    let currentSession = null;
    let busy = false;
    let refreshTimer = null;
    let databasePromise = null;
    let pending = false;

    // =========================================================
    // CONVERSATION ID
    // =========================================================
    function getSessionId() {
        const match = location.pathname.match(/\/a\/chat\/s\/([^/?#]+)/i);
        return match ? match[1] : null;
    }

    // =========================================================
    // INDEXEDDB
    // =========================================================
    function openDatabase() {
        if (databasePromise) return databasePromise;

        databasePromise = new Promise((resolve, reject) => {
            try {
                const request = indexedDB.open(
                    CONFIG.DB_NAME,
                    CONFIG.DB_VERSION
                );

                request.onsuccess = () => resolve(request.result);
                request.onerror = () => reject(request.error);
            } catch (error) {
                reject(error);
            }
        });

        return databasePromise;
    }

    async function readIndexedDB(sessionId) {
        try {
            const db = await openDatabase();

            return await new Promise(resolve => {
                try {
                    const transaction = db.transaction(
                        CONFIG.STORE,
                        'readonly'
                    );

                    const store = transaction.objectStore(CONFIG.STORE);
                    const request = store.getAll();

                    request.onsuccess = () => {
                        const records = request.result || [];

                        const record =
                            records.find(item =>
                                item && item.key === sessionId
                            ) ||
                            records.find(item =>
                                item &&
                                item.data &&
                                item.data.chat_session &&
                                item.data.chat_session.id === sessionId
                            );

                        if (record) {
                            const messages =
                                (record.data && record.data.chat_messages) ||
                                record.chat_messages;

                            resolve(Array.isArray(messages) ? messages : null);
                        } else {
                            resolve(null);
                        }
                    };

                    request.onerror = () => resolve(null);
                } catch (error) {
                    resolve(null);
                }
            });
        } catch (error) {
            log('IndexedDB access failed:', error.message);
            return null;
        }
    }

    // =========================================================
    // MESSAGE DATA
    // =========================================================
    function addMessage(message) {
        if (!message) return false;

        const id = message.message_id != null
            ? message.message_id
            : message.id;

        if (id == null) return false;

        const timestamp = toMilliseconds(
            message.inserted_at != null
                ? message.inserted_at
                : message.insertedAt
        );

        if (!timestamp) return false;

        messageMap.set(Number(id), {
            date: new Date(timestamp),
            role: message.role || message.author_role || message.sender || ''
        });

        return true;
    }

    function ingestArray(messages) {
        if (!Array.isArray(messages)) return 0;

        let count = 0;

        for (const message of messages) {
            if (addMessage(message)) count++;
        }

        return count;
    }

    function ingestNetworkResponse(json) {
        try {
            const messages = json?.data?.biz_data?.chat_messages;
            return ingestArray(messages);
        } catch (error) {
            return 0;
        }
    }

    // =========================================================
    // NETWORK FALLBACK
    // =========================================================
    async function loadNetworkHistory(sessionId, withCacheReset = false) {
        if (!sessionId || !CONFIG.netFallback) return 0;

        try {
            let url =
                `/api/v0/chat/history_messages?chat_session_id=${encodeURIComponent(sessionId)}`;

            if (withCacheReset) {
                url += '&cache_version=0&cache_reset_at=0';
            }

            const response = await fetch(url, {
                method: 'GET',
                credentials: 'include',
                headers: {
                    accept: 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const json = await response.json();
            const count = ingestNetworkResponse(json);

            if (count === 0 && !withCacheReset) {
                return await loadNetworkHistory(sessionId, true);
            }

            return count;
        } catch (error) {
            log('Network fallback failed:', error.message);
            return 0;
        }
    }

    // =========================================================
    // LOAD CONVERSATION
    // =========================================================
    async function loadSession(sessionId) {
        if (!sessionId || busy) return;

        busy = true;

        try {
            const messages = await readIndexedDB(sessionId);
            const count = ingestArray(messages || []);

            if (count > 0) {
                info(`Loaded ${count} timestamps from IndexedDB.`);
            } else if (CONFIG.netFallback) {
                const networkCount = await loadNetworkHistory(sessionId);

                if (networkCount > 0) {
                    info(`Loaded ${networkCount} timestamps from the network.`);
                } else {
                    info('No timestamp data available for this conversation.');
                }
            }
        } catch (error) {
            log('Session loading failed:', error.message);
        } finally {
            busy = false;
            schedule();
        }
    }

    // =========================================================
    // CAPTURE APPLICATION NETWORK RESPONSES
    // =========================================================
    function harvestResponse(text) {
        try {
            const json = JSON.parse(text);
            const count = ingestNetworkResponse(json);

            if (count > 0) {
                info(`Captured ${count} timestamps from an API response.`);
                schedule();
            }
        } catch (error) {
            // Ignore unrelated responses.
        }
    }

    const originalFetch = window.fetch;

    window.fetch = function (...args) {
        const url = args[0] &&
            (typeof args[0] === 'string' ? args[0] : args[0].url) || '';

        return originalFetch.apply(this, args).then(response => {
            if (
                typeof url === 'string' &&
                url.includes('/api/v0/chat/history_messages')
            ) {
                response.clone().text()
                    .then(harvestResponse)
                    .catch(() => {});
            }

            return response;
        });
    };

    const originalOpen = XMLHttpRequest.prototype.open;
    const originalSend = XMLHttpRequest.prototype.send;

    XMLHttpRequest.prototype.open = function (method, url) {
        this.__timestampUrl = url;
        return originalOpen.apply(this, arguments);
    };

    XMLHttpRequest.prototype.send = function () {
        this.addEventListener('load', () => {
            const url = this.__timestampUrl || '';

            if (
                typeof url === 'string' &&
                url.includes('/api/v0/chat/history_messages')
            ) {
                harvestResponse(this.responseText);
            }
        });

        return originalSend.apply(this, arguments);
    };

    // =========================================================
    // MESSAGE ROW HELPERS
    // =========================================================
    function isMessageRow(row) {
        return !!row.querySelector(
            '[class*="message" i], ' +
            '[class*="markdown" i], ' +
            '[class*="bubble" i], ' +
            '[class*="collapsible" i]'
        );
    }

    // =========================================================
    // RENDER TIMESTAMP
    // =========================================================
    function renderRow(row) {
        if (!row || !isMessageRow(row)) return;

        const key = row.getAttribute('data-virtual-list-item-key');

        if (key == null) return;

        const id = Number(key);
        const message = messageMap.get(id);

        let element = row.querySelector(`.${CONFIG.timestampClass}`);

        const isPrompt = !row.querySelector(
            '.ds-markdown, .ds-assistant-message-main-content'
        );

        // Show a neutral placeholder until the real timestamp is available
        const formatted = message ? formatDate(message.date) : 'Loading timestamp…';

        if (!formatted) return;

        if (!element) {
            element = document.createElement('div');
            element.className = CONFIG.timestampClass;
        }

        element.dataset.role = isPrompt ? 'prompt' : 'reply';

        // Write only on change, otherwise the MutationObserver loops
        if (element.textContent !== formatted) element.textContent = formatted;
        element.classList.toggle('pending', !message);
        if (message) element.title = message.date.toLocaleString();

        placeTimestamp(row, element, isPrompt);
        alignLine(row, element, isPrompt);

        if (!message && currentSession && !busy && !refreshTimer) {
            scheduleRefresh();
        }
    }

    // =========================================================
    // PLACEMENT AND ALIGNMENT
    // =========================================================
    // Moves the line only when it is out of place
    function placeTimestamp(row, element, isPrompt) {
        if (!CONFIG.timestampAtBottom) {
            if (row.firstElementChild !== element) row.prepend(element);
            return;
        }

        const actions = [...row.children].filter(child =>
            child !== element &&
            !child.classList.contains('ds-message') &&
            child.querySelector('.ds-button')
        ).pop();

        const outside = isPrompt ? CONFIG.promptOutsideBox : CONFIG.replyOutsideBox;

        if (!actions) {
            if (row.lastElementChild !== element) row.appendChild(element);
        } else if (outside) {
            if (actions.nextElementSibling !== element) actions.after(element);
        } else if (actions.previousElementSibling !== element) {
            actions.before(element);
        }
    }

    function getScrollArea(row) {
        for (let node = row.parentElement; node; node = node.parentElement) {
            if (/auto|scroll/.test(getComputedStyle(node).overflowY)) return node;
        }

        return document.documentElement;
    }

    function alignLine(row, element, isPrompt) {
        const side = isPrompt ? 'right' : 'left';
        const current = parseFloat(element.style.left) || 0;
        const padding = parseFloat(element.style.getPropertyValue(`padding-${side}`)) || 0;
        const rect = element.getBoundingClientRect();
        let shift = 0;
        let indent = 0;

        if (CONFIG.alignTimestamps) {
            const message = row.querySelector('.ds-message');
            const anchor = isPrompt ? message?.firstElementChild : message;
            const box = anchor?.getBoundingClientRect();
            if (!box?.width) return;

            const edge = rect[side] - current;
            indent = Math.max(0, isPrompt ? edge - box.right : box.left - edge);
        } else {
            const area = getScrollArea(row);
            const left = area.getBoundingClientRect().left + area.clientLeft;
            const goal = isPrompt ? left + area.clientWidth - 16 : left + 16;
            shift = current + goal - rect[side];
        }

        if (Math.abs(shift - current) < 1 && Math.abs(indent - padding) < 1) return;

        element.style.setProperty('position', 'relative', 'important');
        element.style.setProperty('left', `${Math.round(shift)}px`, 'important');
        element.style.setProperty(`padding-${side}`, `${Math.round(indent)}px`, 'important');
    }

    // =========================================================
    // SCAN MESSAGE ROWS
    // =========================================================
    function scan() {
        document.querySelectorAll(CONFIG.rowSelector).forEach(renderRow);
    }

    function schedule() {
        if (pending) return;

        pending = true;

        requestAnimationFrame(() => {
            pending = false;
            scan();
        });
    }

    function scheduleRefresh() {
        refreshTimer = setTimeout(() => {
            refreshTimer = null;

            if (currentSession && !busy) {
                loadSession(currentSession);
            }
        }, 1500);
    }

    // =========================================================
    // CONVERSATION NAVIGATION
    // =========================================================
    function checkSession() {
        const sessionId = getSessionId();

        if (sessionId === currentSession) return;

        currentSession = sessionId;
        messageMap.clear();

        document.querySelectorAll(`.${CONFIG.timestampClass}`)
            .forEach(element => element.remove());

        if (currentSession) {
            log('Conversation changed. Loading timestamps.');
            loadSession(currentSession);
        }

        schedule();
    }

    const originalPushState = history.pushState;
    const originalReplaceState = history.replaceState;

    history.pushState = function () {
        originalPushState.apply(this, arguments);
        checkSession();
    };

    history.replaceState = function () {
        originalReplaceState.apply(this, arguments);
        checkSession();
    };

    window.addEventListener('popstate', checkSession);

    setInterval(checkSession, 2000);

    // =========================================================
    // INITIALIZATION
    // =========================================================
    function start() {
        if (!document.body) {
            requestAnimationFrame(start);
            return;
        }

        injectStyles();
        checkSession();

        new MutationObserver(schedule).observe(document.body, {
            childList: true,
            subtree: true
        });

        // Layout can shift without new nodes (window or sidebar resize)
        window.addEventListener('resize', schedule);
        setInterval(schedule, 2000);

        info('Timestamp script initialized.');
    }

    start();
    }

    // #########################################################
    // GROK
    // #########################################################
    function grokSite() {

    // =========================================================
    // CONFIGURATION
    // =========================================================
    const CONFIG = resolveConfig('grok', {
        messageSelector: '[id^="response-"]'
    });

    const UUID = '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}';
    const ID_RE = new RegExp(`^response-(${UUID})$`, 'i');
    const UUID_RE = new RegExp(`^${UUID}$`, 'i');

    const BATCH = 50;
    const RETRY_MS = [1500, 3000, 6000, 15000, 30000, 60000];

    const known = new Map(); // responseId -> { ms, isUser }
    const tries = new Map(); // responseId -> { count, next }

    let chatId = null;
    let busy = false;
    let pauseUntil = 0;
    let timer = null;

    const MESSAGE_SELECTOR = CONFIG.messageSelector;

    // =========================================================
    // STYLES
    // =========================================================
    function injectStyles() {
        if (document.getElementById('grok-timestamp-styles')) return;

        const style = document.createElement('style');
        style.id = 'grok-timestamp-styles';

        style.textContent = `
            .${CONFIG.timestampClass} {
                display: block;
                align-self: stretch;
                width: 100%;
                box-sizing: border-box;
                padding: ${CONFIG.padding};
                margin-top: ${CONFIG.timestampAtBottom ? CONFIG.marginTop : '0'};
                margin-bottom: ${CONFIG.timestampAtBottom ? '0' : CONFIG.marginBottom};
                text-align: left;
                white-space: nowrap;
                font-family: ${CONFIG.fontFamily};
                font-size: ${CONFIG.fontSize};
                font-weight: ${CONFIG.fontWeight};
                font-style: ${CONFIG.fontStyle};
                line-height: 1.4;
                color: ${CONFIG.color};
                user-select: text;
            }

            .${CONFIG.timestampClass}[data-role="prompt"] {
                text-align: right;
            }
        `;

        document.head.appendChild(style);
    }

    // =========================================================
    // CONVERSATION ID
    // =========================================================
    // Normal chats: /c/<id>. Project chats: /project/<id>?chat=<id>.
    function currentChat() {
        const direct = location.pathname.match(/^\/c\/([^/]+)/)?.[1];
        const id = direct ?? new URLSearchParams(location.search).get('chat');

        return id && UUID_RE.test(id) ? id : null;
    }

    // =========================================================
    // TIMESTAMP FORMATTING
    // =========================================================
    // Uses the browser's local timezone.
    function format(ms) {
        const d = new Date(ms);

        if (!Number.isFinite(d.getTime())) return null;

        const months = [
            'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
            'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
        ];
        const hours = d.getHours();
        const pad = n => String(n).padStart(2, '0');

        return `${months[d.getMonth()]} ${d.getDate()} ${d.getFullYear()} - ` +
            `${hours % 12 || 12}:${pad(d.getMinutes())}:${pad(d.getSeconds())} ` +
            `${hours >= 12 ? 'PM' : 'AM'}`;
    }

    // =========================================================
    // DOM TIMESTAMP INJECTION
    // =========================================================
    function findLine(el) {
        return el.querySelector(`:scope > .${CONFIG.timestampClass}`);
    }

    // Moves the line only when it is out of place
    function placeLine(el, line, isUser) {
        if (!CONFIG.timestampAtBottom) {
            if (el.firstElementChild !== line) el.prepend(line);
            return;
        }

        // The reply's button row has buttons but no heading (the body has one)
        const actions = !isUser && !CONFIG.replyOutsideBox
            ? [...el.children].filter(child =>
                child !== line &&
                child.querySelector('button') &&
                !child.querySelector('h2')
            ).pop()
            : null;

        if (actions) {
            if (actions.previousElementSibling !== line) actions.before(line);
        } else if (el.lastElementChild !== line) {
            el.appendChild(line);
        }
    }

    function getScrollArea(el) {
        for (let node = el.parentElement; node; node = node.parentElement) {
            if (/auto|scroll/.test(getComputedStyle(node).overflowY)) return node;
        }

        return document.documentElement;
    }

    function alignLine(el, line, isUser) {
        const side = isUser ? 'right' : 'left';
        const current = parseFloat(line.style.left) || 0;
        const padding = parseFloat(line.style.getPropertyValue(`padding-${side}`)) || 0;
        const rect = line.getBoundingClientRect();
        let shift = 0;
        let indent = 0;

        if (CONFIG.alignTimestamps) {
            const anchor = isUser ? el.querySelector('h2')?.parentElement : el;
            const box = anchor?.getBoundingClientRect();
            if (!box?.width) return;

            const edge = rect[side] - current;
            indent = Math.max(0, isUser ? edge - box.right : box.left - edge);
        } else {
            const area = getScrollArea(el);
            const left = area.getBoundingClientRect().left + area.clientLeft;
            const goal = isUser ? left + area.clientWidth - 16 : left + 16;
            shift = current + goal - rect[side];
        }

        if (Math.abs(shift - current) < 1 && Math.abs(indent - padding) < 1) return;

        line.style.position = 'relative';
        line.style.left = `${Math.round(shift)}px`;
        line.style.setProperty(`padding-${side}`, `${Math.round(indent)}px`);
    }

    function setLabel(el, { ms, isUser }) {
        const label = format(ms);

        if (!label) return;

        const line = findLine(el) || document.createElement('div');
        const role = isUser ? 'prompt' : 'reply';

        // Write only on change, otherwise the observer keeps firing
        if (line.className !== CONFIG.timestampClass) {
            line.className = CONFIG.timestampClass;
        }
        if (line.textContent !== label) line.textContent = label;
        if (line.dataset.role !== role) line.dataset.role = role;

        placeLine(el, line, isUser);
        alignLine(el, line, isUser);
    }

    // Apply known timestamps and return IDs still missing timestamps.
    function paint() {
        const missing = new Set();

        for (const el of document.querySelectorAll(MESSAGE_SELECTOR)) {
            const id = el.id.match(ID_RE)?.[1];

            if (!id) continue;

            const info = known.get(id);

            if (info) {
                setLabel(el, info);
            } else {
                findLine(el)?.remove();
                missing.add(id);
            }
        }

        return [...missing];
    }

    // =========================================================
    // FETCH ORIGINAL SERVER TIMESTAMPS
    // =========================================================
    async function loadResponses(conversationId, responseIds) {
        const res = await fetch(
            `/rest/app-chat/conversations/${conversationId}/load-responses`,
            {
                method: 'POST',
                credentials: 'same-origin',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                    'x-xai-request-id': crypto.randomUUID()
                },
                body: JSON.stringify({ responseIds })
            }
        );

        if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
        }

        const json = await res.json();

        if (!Array.isArray(json?.responses)) {
            throw new Error('No responses array in response');
        }

        return json.responses;
    }

    // =========================================================
    // SCHEDULING
    // =========================================================
    function schedule(ms) {
        clearTimeout(timer);
        timer = setTimeout(update, Math.max(ms, 300));
    }

    // =========================================================
    // UPDATE TIMESTAMPS
    // =========================================================
    async function update() {
        const id = currentChat();

        if (id !== chatId) {
            chatId = id;
            known.clear();
            tries.clear();
            pauseUntil = 0;
        }

        const missing = paint();

        if (!id || !missing.length || busy) {
            return;
        }

        const now = Date.now();

        if (now < pauseUntil) {
            return schedule(pauseUntil - now);
        }

        const pending = missing.filter(
            m => (tries.get(m)?.count ?? 0) < RETRY_MS.length
        );

        if (!pending.length) {
            return;
        }

        const due = pending
            .filter(m => (tries.get(m)?.next ?? 0) <= now)
            .slice(0, BATCH);

        if (!due.length) {
            return schedule(
                Math.min(...pending.map(m => tries.get(m).next)) - now
            );
        }

        busy = true;

        try {
            const responses = await loadResponses(id, due);

            if (id !== currentChat()) {
                return;
            }

            for (const r of responses) {
                const ms = Date.parse(r?.createTime);

                if (r?.responseId && Number.isFinite(ms)) {
                    known.set(r.responseId, {
                        ms,
                        isUser: String(r.sender).toLowerCase() === 'human'
                    });
                }
            }
        } catch (err) {
            console.warn('[Grok Timestamps]', err.message);
            pauseUntil = Date.now() + 10000;
        } finally {
            busy = false;

            if (id === currentChat()) {
                for (const m of due) {
                    if (known.has(m)) continue;

                    const count = tries.get(m)?.count ?? 0;

                    tries.set(m, {
                        count: count + 1,
                        next: Date.now() +
                            RETRY_MS[Math.min(count, RETRY_MS.length - 1)]
                    });
                }
            }

            schedule(300);
        }
    }

    // =========================================================
    // DOM OBSERVER
    // =========================================================
    // Throttle updates during streaming responses.
    let queued = false;

    function setupObserver() {
        new MutationObserver(() => {
            if (queued) return;

            queued = true;

            setTimeout(() => {
                queued = false;
                update();
            }, 300);
        }).observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    // =========================================================
    // INITIALIZATION
    // =========================================================
    function init() {
        injectStyles();
        setupObserver();
        update();

        // Layout can shift without new nodes (window or sidebar resize)
        window.addEventListener('resize', paint);
        setInterval(update, 2000);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
    }

    // #########################################################
    // MISTRAL LE CHAT
    // #########################################################
    function mistralSite() {

    // =========================================================
    // CONFIGURATION
    // =========================================================
    const CONFIG = resolveConfig('mistral', {
        debug: false
    });

    const log = (...args) => {
        if (CONFIG.debug) console.log('[Mistral Timestamps]', ...args);
    };

    const known = new Map(); // "id" or "id:version" -> ms

    // =========================================================
    // CAPTURE SERVER TIMESTAMPS
    // =========================================================
    function collect(data) {
        const stack = [data];
        let count = 0;

        while (stack.length) {
            const item = stack.pop();
            if (!item || typeof item !== 'object') continue;

            if (typeof item.id === 'string' && typeof item.createdAt === 'string') {
                const ms = Date.parse(item.createdAt);

                if (Number.isFinite(ms)) {
                    if (item.version != null) known.set(`${item.id}:${item.version}`, ms);
                    known.set(item.id, ms);
                    count++;
                }
            }

            for (const child of Object.values(item)) stack.push(child);
        }

        return count;
    }

    // Accepts a single JSON body or one JSON value per line (streamed batches)
    function harvest(text) {
        let count = 0;

        try {
            count = collect(JSON.parse(text));
        } catch {
            for (const line of text.split('\n')) {
                try {
                    count += collect(JSON.parse(line));
                } catch {
                    // Not JSON
                }
            }
        }

        log(`Captured ${count} dated records.`);
        if (count) schedule();
    }

    const originalFetch = window.fetch;

    window.fetch = function (...args) {
        const url = String(args[0]?.url || args[0] || '');

        return originalFetch.apply(this, args).then(response => {
            if (/\/api\/trpc\/[^?]*message\./.test(url)) {
                response.clone().text().then(harvest).catch(() => {});
            }

            return response;
        });
    };

    // =========================================================
    // FORMATTING
    // =========================================================
    function format(ms, withSeconds) {
        const date = new Date(ms);
        const months = [
            'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
            'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
        ];
        const hours = date.getHours();
        const pad = n => String(n).padStart(2, '0');
        const seconds = withSeconds ? `:${pad(date.getSeconds())}` : '';

        return `${months[date.getMonth()]} ${date.getDate()} ${date.getFullYear()} - ` +
            `${hours % 12 || 12}:${pad(date.getMinutes())}${seconds} ` +
            `${hours >= 12 ? 'PM' : 'AM'}`;
    }

    // Fallback: the page's own "Oct 19, 4:00pm" text (no seconds, year inferred)
    function parsePageText(text) {
        const match = text.trim().match(
            /^([A-Za-z]{3})\s+(\d{1,2}),(?:\s*(\d{4}),)?\s*(\d{1,2}):(\d{2})(?::\d{2})?\s*(am|pm)$/i
        );
        if (!match) return null;

        const [, month, day, year, hour, minute, meridiem] = match;
        const monthIndex = new Date(`${month} 1, 2000`).getMonth();
        const now = new Date();
        const date = new Date(
            Number(year) || now.getFullYear(), monthIndex, Number(day),
            Number(hour) % 12 + (/pm/i.test(meridiem) ? 12 : 0), Number(minute)
        );

        if (!year && date > now) date.setFullYear(date.getFullYear() - 1);

        return Number.isNaN(date.getTime()) ? null : date.getTime();
    }

    // =========================================================
    // STYLES
    // =========================================================
    function injectStyles() {
        const style = document.createElement('style');

        style.textContent = `
            .${CONFIG.timestampClass} {
                display: block !important;
                align-self: stretch !important;
                width: 100% !important;
                box-sizing: border-box !important;
                margin-top: ${CONFIG.marginTop} !important;
                margin-bottom: ${CONFIG.marginBottom} !important;
                font-family: ${CONFIG.fontFamily} !important;
                font-size: ${CONFIG.fontSize} !important;
                font-weight: ${CONFIG.fontWeight} !important;
                font-style: ${CONFIG.fontStyle} !important;
                padding: ${CONFIG.padding};
                color: ${CONFIG.color} !important;
                line-height: 1.4 !important;
                text-align: left !important;
                white-space: nowrap !important;
            }

            .${CONFIG.timestampClass}[data-role="prompt"] {
                text-align: right !important;
            }

            [data-mt-native] {
                display: none !important;
            }
        `;

        document.head.appendChild(style);
    }

    // =========================================================
    // PLACEMENT AND ALIGNMENT
    // =========================================================
    function placeLine(column, line, isPrompt) {
        if (!CONFIG.timestampAtBottom) {
            if (column.firstElementChild !== line) column.prepend(line);
            return;
        }

        const actions = column.querySelector(':scope > .min-h-8');
        const outside = isPrompt ? CONFIG.promptOutsideBox : CONFIG.replyOutsideBox;

        if (!actions) {
            if (column.lastElementChild !== line) column.appendChild(line);
        } else if (outside) {
            if (actions.nextElementSibling !== line) actions.after(line);
        } else if (actions.previousElementSibling !== line) {
            actions.before(line);
        }
    }

    function getScrollArea(element) {
        for (let node = element.parentElement; node; node = node.parentElement) {
            if (/auto|scroll/.test(getComputedStyle(node).overflowY)) return node;
        }

        return document.documentElement;
    }

    function alignLine(column, line, isPrompt) {
        const side = isPrompt ? 'right' : 'left';
        const current = parseFloat(line.style.left) || 0;
        const padding = parseFloat(line.style.getPropertyValue(`padding-${side}`)) || 0;
        const rect = line.getBoundingClientRect();
        let shift = 0;
        let indent = 0;

        if (CONFIG.alignTimestamps) {
            const anchor = isPrompt
                ? column.querySelector(':scope > [class*="rounded-3xl"]')
                : column;
            const box = anchor?.getBoundingClientRect();
            if (!box?.width) return;

            const edge = rect[side] - current;
            indent = Math.max(0, isPrompt ? edge - box.right : box.left - edge);
        } else {
            const area = getScrollArea(column);
            const left = area.getBoundingClientRect().left + area.clientLeft;
            const goal = isPrompt ? left + area.clientWidth - 16 : left + 16;
            shift = current + goal - rect[side];
        }

        if (Math.abs(shift - current) < 1 && Math.abs(indent - padding) < 1) return;

        line.style.setProperty('position', 'relative', 'important');
        line.style.setProperty('left', `${Math.round(shift)}px`, 'important');
        line.style.setProperty(`padding-${side}`, `${Math.round(indent)}px`, 'important');
    }

    // =========================================================
    // RENDER
    // =========================================================
    function render(message) {
        const column = message.querySelector(':scope > .flex-col');
        if (!column) return;

        const id = message.dataset.messageId;
        const server = known.get(`${id}:${message.dataset.messageVersion}`) ?? known.get(id);

        const native = [...message.querySelectorAll('.text-hint.text-sm')]
            .find(node => parsePageText(node.textContent) != null);
        const ms = server ?? (native ? parsePageText(native.textContent) : null);

        let line = column.querySelector(`:scope > .${CONFIG.timestampClass}`);

        if (ms == null) {
            line?.remove();
            return;
        }

        if (!line) {
            line = document.createElement('div');
            line.className = CONFIG.timestampClass;
        }

        const isPrompt = message.dataset.messageAuthorRole === 'user';
        const role = isPrompt ? 'prompt' : 'reply';
        const source = server != null ? 'server' : 'page';
        const text = format(ms, server != null);

        // Write only on change, otherwise the observer keeps firing
        if (line.textContent !== text) line.textContent = text;
        if (line.dataset.role !== role) line.dataset.role = role;
        if (line.dataset.source !== source) line.dataset.source = source;

        native?.setAttribute('data-mt-native', '');

        placeLine(column, line, isPrompt);
        alignLine(column, line, isPrompt);
    }

    let pending = false;

    function schedule() {
        if (pending) return;
        pending = true;

        requestAnimationFrame(() => {
            pending = false;
            document.querySelectorAll('[data-message-author-role][data-message-id]')
                .forEach(render);
        });
    }

    // =========================================================
    // INITIALIZATION
    // =========================================================
    function start() {
        if (!document.body) {
            requestAnimationFrame(start);
            return;
        }

        injectStyles();

        new MutationObserver(schedule).observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true
        });
        window.addEventListener('resize', schedule);
        setInterval(schedule, 2000);
        schedule();

        console.info('[Mistral Timestamps] Initialized.');
    }

    start();
    }

    // #########################################################
    // AMBOSS
    // #########################################################
    function ambossSite() {

    // =========================================================
    // CONFIGURATION
    // =========================================================
    const CONFIG = resolveConfig('amboss');

    // =========================================================
    // FORMATTING
    // =========================================================
    function format(date) {
        const months = [
            'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
            'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
        ];
        const hours = date.getHours();
        const pad = n => String(n).padStart(2, '0');

        return `${months[date.getMonth()]} ${date.getDate()} ${date.getFullYear()} - ` +
            `${hours % 12 || 12}:${pad(date.getMinutes())}:${pad(date.getSeconds())} ` +
            `${hours >= 12 ? 'PM' : 'AM'}`;
    }

    // =========================================================
    // STYLES
    // =========================================================
    function injectStyles() {
        const style = document.createElement('style');

        style.textContent = `
            .${CONFIG.timestampClass} {
                display: block !important;
                align-self: stretch !important;
                width: 100% !important;
                box-sizing: border-box !important;
                margin-top: ${CONFIG.marginTop} !important;
                margin-bottom: ${CONFIG.marginBottom} !important;
                font-family: ${CONFIG.fontFamily} !important;
                font-size: ${CONFIG.fontSize} !important;
                font-weight: ${CONFIG.fontWeight} !important;
                font-style: ${CONFIG.fontStyle} !important;
                padding: ${CONFIG.padding};
                color: ${CONFIG.color} !important;
                line-height: 1.4 !important;
                text-align: left !important;
                white-space: nowrap !important;
            }

            .${CONFIG.timestampClass}[data-far="true"][data-role="prompt"] {
                text-align: right !important;
            }

            time[data-amboss-native] {
                ${CONFIG.hideHeaderTime
                    ? 'display: none !important;'
                    : 'opacity: 1 !important; visibility: visible !important;'}
            }
        `;

        (document.head || document.documentElement).appendChild(style);
    }

    // =========================================================
    // PLACEMENT AND ALIGNMENT
    // =========================================================
    function placeLine(body, line, isPrompt) {
        if (!CONFIG.timestampAtBottom) {
            if (body.firstElementChild !== line) body.prepend(line);
            return;
        }

        // The action row is the child holding a group of buttons
        const actions = [...body.children].find(child =>
            child.querySelector(':scope > div > button')
        );
        const outside = isPrompt ? CONFIG.promptOutsideBox : CONFIG.replyOutsideBox;

        if (!actions) {
            if (body.lastElementChild !== line) body.appendChild(line);
        } else if (outside) {
            if (actions.nextElementSibling !== line) actions.after(line);
        } else if (actions.previousElementSibling !== line) {
            actions.before(line);
        }
    }

    function getScrollArea(element) {
        for (let node = element.parentElement; node; node = node.parentElement) {
            if (/auto|scroll/.test(getComputedStyle(node).overflowY)) return node;
        }

        return document.documentElement;
    }

    // When aligned, the line already shares the text's left edge
    function alignLine(body, line, isPrompt) {
        const current = parseFloat(line.style.left) || 0;
        let shift = 0;

        if (!CONFIG.alignTimestamps) {
            const rect = line.getBoundingClientRect();
            const area = getScrollArea(body);
            const left = area.getBoundingClientRect().left + area.clientLeft;
            const goal = isPrompt ? left + area.clientWidth - 16 : left + 16;
            shift = current + goal - (isPrompt ? rect.right : rect.left);
        }

        if (Math.abs(shift - current) < 1) return;

        line.style.setProperty('position', 'relative', 'important');
        line.style.setProperty('left', `${Math.round(shift)}px`, 'important');
    }

    // =========================================================
    // RENDER
    // =========================================================
    function render(time) {
        const header = time.closest('.user-turn, .agent-turn');
        const turn = header?.closest('div.group');
        const body = turn?.children[1]?.firstElementChild;
        const date = new Date(time.getAttribute('datetime'));

        if (!body || Number.isNaN(date.getTime())) return;

        const isPrompt = header.classList.contains('user-turn');
        const role = isPrompt ? 'prompt' : 'reply';
        const text = format(date);

        let line = body.querySelector(`:scope > .${CONFIG.timestampClass}`);

        if (!line) {
            line = document.createElement('div');
            line.className = CONFIG.timestampClass;
            line.dataset.far = String(!CONFIG.alignTimestamps);
        }

        // Write only on change, otherwise the observer keeps firing
        if (line.textContent !== text) line.textContent = text;
        if (line.dataset.role !== role) line.dataset.role = role;
        if (!time.hasAttribute('data-amboss-native')) {
            time.setAttribute('data-amboss-native', '');
        }

        placeLine(body, line, isPrompt);
        alignLine(body, line, isPrompt);
    }

    let pending = false;

    function schedule() {
        if (pending) return;
        pending = true;

        requestAnimationFrame(() => {
            pending = false;
            document.querySelectorAll('time[datetime]').forEach(render);
        });
    }

    // =========================================================
    // INITIALIZATION
    // =========================================================
    function start() {
        if (!document.body) {
            requestAnimationFrame(start);
            return;
        }

        injectStyles();

        new MutationObserver(schedule).observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['datetime']
        });
        window.addEventListener('resize', schedule);
        setInterval(schedule, 2000);
        schedule();
    }

    start();
    }

    // =========================================================
    // RUN THE MATCHING SITE
    // =========================================================
    const SITES = {
        'chatgpt.com': [renderChatgpt, chatgptSite],
        'chat.openai.com': [renderChatgpt, chatgptSite],
        'claude.ai': [renderClaude, claudeSite],
        'gemini.google.com': [renderGemini, geminiSite],
        'chat.deepseek.com': [renderDeepseek, deepseekSite],
        'grok.com': [renderGrok, grokSite],
        'chat.mistral.ai': [renderMistral, mistralSite],
        'chat.amboss.com': [renderAmboss, ambossSite],
        'next.amboss.com': [renderAmboss, ambossSite]
    };

    const [enabled, run] = SITES[location.hostname] || [];

    if (enabled) run();
})();
