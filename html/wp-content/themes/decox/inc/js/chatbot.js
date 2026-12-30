// File: inc/js/chatbot.js
// *** Đã chuyển sang Bootstrap 5 — chỉ thay class CSS, không đổi logic ***

document.addEventListener('DOMContentLoaded', function () {
    // ==========================================
    // MAINTENANCE GATE
    // Nếu PHP đang bật bảo trì và user chưa có key,
    // không khởi tạo chatbot để tránh gọi API phía sau.
    // ==========================================
    if (window.DEZON_CHATBOT_MAINTENANCE_LOCKED === true) {
        console.warn('[Dezon Chatbot] Maintenance mode is active. Chatbot initialization stopped.');
        return;
    }

    // Quản lý Session ID
    let sessionId = sessionStorage.getItem('current_chat_session');
    if (!sessionId) {
        // Mặc định: mỗi lần MỚI vào /planning/ (tab mới) -> mở NEW CHAT.
        // Cuộc chat cũ vẫn xem lại được ở danh sách chat đã lưu (sidebar).
        sessionId = 'session_' + Math.random().toString(36).substring(2, 9);
        sessionStorage.setItem('current_chat_session', sessionId);
    }
    localStorage.setItem('dezon_active_session', sessionId);

    // ==========================================
    // AUTO-RESUME CHAT SAU KHI SSO CALLBACK
    // ==========================================
    (function checkResumeAfterLogin() {
        if (!DezonChatData.isLoggedIn) return;

        const urlParams = new URLSearchParams(window.location.search);

        let pendingContext = null;

        try {
            pendingContext = JSON.parse(localStorage.getItem('dezon_pending_login_context') || 'null');
        } catch (e) {
            pendingContext = null;
        }

        // Fallback cho code cũ
        const legacyPendingSession = localStorage.getItem('pending_pdf_session');

        const pendingSession =
            pendingContext?.sessionId ||
            localStorage.getItem('dezon_pending_login_session') ||
            legacyPendingSession;

        if (!pendingSession) return;

        sessionId = pendingSession;
        sessionStorage.setItem('current_chat_session', sessionId);
        localStorage.setItem('dezon_active_session', sessionId);

        const savedMessages = JSON.parse(localStorage.getItem('chat_msgs_' + sessionId) || '[]');
        const pendingMessages =
            pendingContext?.messages ||
            JSON.parse(localStorage.getItem('dezon_pending_login_messages') || '[]');

        if (savedMessages.length === 0 && pendingMessages.length > 0) {
            localStorage.setItem('chat_msgs_' + sessionId, JSON.stringify(pendingMessages));
        }

        const action = pendingContext?.action || 'restore_chat';
        const exportType = pendingContext?.exportType || sessionStorage.getItem('pending_export_type');

        window._justLoggedIn = true;
        window._pendingLoginAction = action;

        if (urlParams.get('resume_export') === '1') {
            window._autoExportFile = exportType || 'pdf';
        }

        if (action === 'export_table_pdf') {
            window._autoExportFile = 'pdf'; // Triggger click nút dưới bảng
        } else if (action === 'export_table_excel') {
            window._autoExportFile = 'excel';
        } else if (action === 'export_full_pdf' || action === 'export_pdf') {
            window._autoExportPDF = true;
            window._autoResumeCommand = pendingContext?.lastCommand || 'Xuất PDF toàn bộ khái toán';
            window._autoExportFile = null;
        } else if (action === 'export_full_excel' || action === 'export_excel') {
            window._autoExportPDF = true;
            window._autoResumeCommand = pendingContext?.lastCommand || 'Xuất file Excel báo giá cho tôi';
            window._autoExportFile = null;
        } else if (action === 'bidding') {
            window._autoExportFile = 'bidding';
        } else if (action === 'detail_request') {
            window._autoResumeDetailRequest = true;
            window._autoResumeCommand = pendingContext?.lastCommand || '';
        } else if (urlParams.get('resume_export') === '1') {
            // Fallback cho URL cũ
            if (exportType === 'pdf') window._autoExportFile = 'pdf';
            if (exportType === 'excel') window._autoExportFile = 'excel';
        }


        localStorage.removeItem('dezon_pending_login_context');
        localStorage.removeItem('dezon_pending_login_session');
        localStorage.removeItem('dezon_pending_login_messages');

        // Xóa key cũ sau khi đã restore
        localStorage.removeItem('pending_pdf_session');
        localStorage.removeItem('pending_pdf_messages');

        window.history.replaceState({}, document.title, window.location.pathname);
    })();

    const inputField = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const messagesBox = document.getElementById('messages-box');
    const chatContainer = document.getElementById('chat-container');
    const sidebarHistoryList = document.getElementById('sidebar-history-list');
    const mainArea = document.getElementById('main-area');

    if (!inputField || !sendBtn) return;

    let isFirstMessage = true;
    let currentMessages = [];
    let pendingChatTitle = null;
    let sessionHasTitle = false;
    let lastBiddingData = null;
    let lastQuotationData = null;
    let lastSuggestedChips = [];
    let activeQuoteText = '';
    let activeQuoteTargetId = '';
    let isManualRenamedSession = false;
    let isSendingFromChip = false;

    // ==========================================
    // CHAT GENERATION LOCK
    // Chặn gửi nhiều request, đổi session, tạo new chat
    // khi AI đang xử lý câu trả lời.
    // ==========================================
    let isChatGenerating = false;
    let activeChatRequestId = null;

    function showChatLockNotice(message = 'Vui lòng đợi phản hồi hiện tại hoàn tất trước khi tiếp tục.') {
    const existing = document.getElementById('chat-lock-notice');
    if (existing) {
        existing.querySelector('span').textContent = message;
        existing.classList.remove('hide');
        clearTimeout(existing._hideTimer);
        existing._hideTimer = setTimeout(() => {
            existing.classList.add('hide');
        }, 2600);
        return;
    }

    const notice = document.createElement('div');
    notice.id = 'chat-lock-notice';
    notice.innerHTML = `
        <i class="fa-solid fa-circle-info"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(notice);

    notice._hideTimer = setTimeout(() => {
        notice.classList.add('hide');
    }, 2600);
    }

    function setChatGeneratingState(isGenerating, message = 'Dezon AI đang suy nghĩ, vui lòng chờ trong giây lát…') {
        isChatGenerating = isGenerating;

        document.body.classList.toggle('chat-is-generating', isGenerating);

        if (inputField) {
            inputField.disabled = isGenerating;
            inputField.placeholder = isGenerating
                ? message
                : 'Hỏi bất kỳ điều gì';
        }

        if (sendBtn) {
            sendBtn.disabled = isGenerating || inputField.value.trim() === '';
            sendBtn.setAttribute(
                'aria-label',
                isGenerating ? 'AI đang xử lý câu trả lời' : 'Gửi tin nhắn'
            );
        }

        const newChatBtns = document.querySelectorAll('.btn-new-chat, button[onclick="location.reload()"]');
        newChatBtns.forEach(btn => {
            btn.disabled = isGenerating;
            btn.classList.toggle('is-disabled', isGenerating);
            btn.title = isGenerating
                ? 'Vui lòng đợi Dezon AI trả lời xong trước khi tạo cuộc trò chuyện mới.'
                : '';
        });

        const historyItems = document.querySelectorAll('.chat-hist-item a');
        historyItems.forEach(link => {
            link.classList.toggle('is-disabled', isGenerating);
            link.setAttribute('aria-disabled', isGenerating ? 'true' : 'false');
            link.title = isGenerating
                ? 'Vui lòng đợi Dezon AI trả lời xong trước khi đổi cuộc trò chuyện.'
                : '';
        });
    }

    function guardChatGenerating(actionName = 'thao tác này') {
        if (!isChatGenerating) return false;

        showChatLockNotice(`Dezon AI đang tạo câu trả lời. Vui lòng đợi hoàn tất trước khi ${actionName}.`);
        return true;
    }

    function savePendingLoginContext(action = 'restore_chat', extra = {}) {
    const context = {
        action,
        sessionId,
        messages: currentMessages,
        typedDraft: inputField?.value || '',
        quoteText: activeQuoteText || '',
        quoteTargetId: activeQuoteTargetId || '',
        exportType: extra.exportType || null,
        lastCommand: extra.lastCommand || null,
        createdAt: new Date().toISOString(),
    };

    localStorage.setItem('dezon_pending_login_context', JSON.stringify(context));
    localStorage.setItem('dezon_pending_login_session', sessionId);
    localStorage.setItem('dezon_pending_login_messages', JSON.stringify(currentMessages));

    // Giữ lại key cũ để tương thích với code hiện tại
    localStorage.setItem('pending_pdf_session', sessionId);
    localStorage.setItem('pending_pdf_messages', JSON.stringify(currentMessages));

    if (extra.exportType) {
        sessionStorage.setItem('pending_export_type', extra.exportType);
    }

    }

    function redirectToLoginWithResume(action = 'restore_chat', extra = {}) {
        savePendingLoginContext(action, extra);

        const chatUrl = new URL(window.location.href.split('?')[0]);

        chatUrl.searchParams.set('restore_session', '1');

        if (action === 'export_pdf' || action === 'export_excel' || action === 'bidding') {
            chatUrl.searchParams.set('resume_export', '1');
        }

        if (action === 'detail_request') {
            chatUrl.searchParams.set('resume_detail', '1');
        }

        const loginUrl = new URL(DezonChatData.loginUrl, window.location.origin);
        loginUrl.searchParams.set('return_after', chatUrl.toString());

        window.location.href = loginUrl.toString();
    }

    // ==========================================
    // 1. RENDER SIDEBAR & QUẢN LÝ LỊCH SỬ
    // ==========================================
    function renderSidebarHTML(chats) {
        if (!sidebarHistoryList) return;
        sidebarHistoryList.innerHTML = '';

        chats.forEach(chat => {
            const chatId = chat.sessionId || chat.id;
            const chatTitle = chat.title || 'Chat mới';
            const isActive = chatId === sessionId ? 'active' : '';
            const chatDate = (chat.updatedAt || chat.updated_at || chat.lastTime) ? new Date(chat.updatedAt || chat.updated_at || chat.lastTime).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' }) : '';

            sidebarHistoryList.innerHTML += `
                <div class="chat-hist-item ${isActive}" id="chat-item-${chatId}" data-session-id="${chatId}">
                    <a href="#" onclick="loadOldChat('${chatId}'); return false;">
                        <i class="fa-regular fa-message" style="color:#9ca3af;font-size:12px;flex-shrink:0;"></i>
                        <span class="chat-title">${chatTitle}</span>
                        ${chatDate ? `<span class="chat-date" style="font-size:10px;color:#9ca3af;flex-shrink:0;margin-left:auto;padding-left:6px;">${chatDate}</span>` : ''}
                    </a>
                    <button class="menu-btn" onclick="event.stopPropagation(); toggleChatMenu('${chatId}')" aria-label="Tuỳ chọn">
                        <i class="fa-solid fa-ellipsis" style="font-size:14px;"></i>
                    </button>
                    <div id="menu-${chatId}" class="chat-menu">
                        <button
                            type="button"
                            class="rename-chat-btn"
                            data-chat-id="${chatId}"
                            data-chat-title="${String(chatTitle || '').replace(/"/g, '&quot;').replace(/'/g, '&#039;')}"
                            onclick="event.stopPropagation(); renameChat(this.dataset.chatId, this.dataset.chatTitle);"
                        >
                            <i class="fa-solid fa-pen" style="font-size:11px;color:#9ca3af;"></i> Đổi tên
                        </button>
                        <button class="delete" onclick="event.stopPropagation(); deleteChat('${chatId}')">
                            <i class="fa-solid fa-trash" style="font-size:11px;color:#f87171;"></i> Xóa
                        </button>
                    </div>
                </div>
            `;
        });

        // Hiện nút "Xóa tất cả" khi có ít nhất 1 cuộc trò chuyện
        const _clrAllBtn = document.getElementById('clear-all-chats-btn');
        if (_clrAllBtn) _clrAllBtn.style.display = (chats && chats.length) ? 'inline-flex' : 'none';
    }

    // ==========================================
    // LOAD SIDEBAR — Gọi API động qua Proxy
    // ==========================================
    async function loadSidebarHistory() {
        if (!sidebarHistoryList) return;

        if (DezonChatData.isLoggedIn && DezonChatData.userInfo?.email) {
            if (sidebarHistoryList.innerHTML.trim() === '') {
                sidebarHistoryList.innerHTML = '<div style="font-size:11px;color:#9ca3af;text-align:center;padding:16px 8px;"><i class="fa-solid fa-circle-notch fa-spin" style="margin-right:4px;"></i> Đang tải...</div>';
            }

            try {
                const res = await fetch(DezonChatData.ajaxUrl + '?action=dezon_history', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        action: 'dezon_history',
                        nonce: DezonChatData.nonce,
                        method: 'GET',
                        path: `sessions?userId=${encodeURIComponent(DezonChatData.userInfo.email)}`
                    })
                });

                if (res.ok) {
                    const data = await res.json();
                    const sessions = data.sessions || [];
                    
                    if (sessions.length > 0) {
                        renderSidebarHTML(sessions);
                        DezonChatData.chatSessions = sessions;
                    } else {
                        sidebarHistoryList.innerHTML = '<div style="font-size:11px;color:#9ca3af;text-align:center;padding:16px 8px;">Chưa có lịch sử chat nào.</div>';
                    }
                    loadSidebarFiles();
                } else {
                    sidebarHistoryList.innerHTML = '<div style="font-size:11px;color:#f87171;text-align:center;padding:16px 8px;">Không thể tải lịch sử.</div>';
                }
            } catch (err) {
                console.error("[FE] Lỗi tải sidebar history:", err);
                sidebarHistoryList.innerHTML = '<div style="font-size:11px;color:#f87171;text-align:center;padding:16px 8px;">Lỗi kết nối.</div>';
            }
        } else {
            const savedChats = JSON.parse(localStorage.getItem('dezon_saved_chats') || '[]');
            if (savedChats.length > 0) {
                renderSidebarHTML(savedChats.reverse());
            } else {
                sidebarHistoryList.innerHTML = '<div style="font-size:11px;color:#9ca3af;text-align:center;padding:16px 8px;">Chưa có lịch sử chat nào.</div>';
            }
        }
    }

    window.toggleChatMenu = function (id) {
        document.querySelectorAll('.chat-menu').forEach(menu => {
            if (menu.id !== 'menu-' + id) menu.style.display = 'none';
        });
        const menu = document.getElementById('menu-' + id);
        if (menu) menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
    };

    document.addEventListener('click', function () {
        document.querySelectorAll('.chat-menu').forEach(menu => menu.style.display = 'none');
    });

    // ==========================================
    // XÓA CHAT
    // ==========================================
    window.deleteChat = async function (id) {
        if (!confirm('Bạn có chắc chắn muốn xóa đoạn chat này không?')) return;

        if (DezonChatData.isLoggedIn && DezonChatData.userInfo?.email) {
            try {
                await fetch(DezonChatData.ajaxUrl + '?action=dezon_history', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        action: 'dezon_history',
                        nonce: DezonChatData.nonce,
                        method: 'DELETE',
                        path: `${id}?userId=${encodeURIComponent(DezonChatData.userInfo.email)}`
                    })
                });
            } catch (err) {
                console.error("[FE] Lỗi xóa chat:", err);
            }
        } else {
            let savedChats = JSON.parse(localStorage.getItem('dezon_saved_chats') || '[]');
            savedChats = savedChats.filter(chat => chat.id !== id);
            localStorage.setItem('dezon_saved_chats', JSON.stringify(savedChats));
            localStorage.removeItem('chat_msgs_' + id);
        }

        sessionStorage.removeItem('current_chat_session');
        localStorage.removeItem('dezon_active_session');
        location.reload();
    };

    // ==========================================
    // XÓA TOÀN BỘ CHAT
    // ==========================================
    window.clearAllChats = async function () {
        if (!confirm('Bạn có chắc chắn muốn xóa TOÀN BỘ cuộc trò chuyện không? Hành động này không thể hoàn tác.')) return;

        const btn = document.getElementById('clear-all-chats-btn');
        const btnHtml = btn ? btn.innerHTML : '';
        if (btn) {
            btn.disabled = true;
            btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Đang xóa...';
        }

        try {
            if (DezonChatData.isLoggedIn && DezonChatData.userInfo?.email) {
                const res = await fetch(DezonChatData.ajaxUrl + '?action=dezon_history', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        action: 'dezon_history',
                        nonce: DezonChatData.nonce,
                        method: 'DELETE',
                        path: `sessions?userId=${encodeURIComponent(DezonChatData.userInfo.email)}`
                    })
                });
                if (!res.ok) throw new Error('Bulk delete failed: ' + res.status);
            } else {
                // Guest: dọn toàn bộ chat lưu trong localStorage
                const savedChats = JSON.parse(localStorage.getItem('dezon_saved_chats') || '[]');
                savedChats.forEach(chat => { if (chat && chat.id) localStorage.removeItem('chat_msgs_' + chat.id); });
                localStorage.removeItem('dezon_saved_chats');
                // Dọn nốt các key chat_msgs_* còn sót lại
                for (let i = localStorage.length - 1; i >= 0; i--) {
                    const k = localStorage.key(i);
                    if (k && k.indexOf('chat_msgs_') === 0) localStorage.removeItem(k);
                }
            }
        } catch (err) {
            console.error('[FE] Lỗi xóa toàn bộ chat:', err);
            if (btn) { btn.disabled = false; btn.innerHTML = btnHtml; }
            alert('Không xóa được toàn bộ chat. Vui lòng thử lại.');
            return;
        }

        sessionStorage.removeItem('current_chat_session');
        localStorage.removeItem('dezon_active_session');
        location.reload();
    };

    function openRenameChatModal(oldName = '') {
        return new Promise((resolve) => {
            const existing = document.getElementById('dz-rename-chat-modal');
            if (existing) existing.remove();

            const modal = document.createElement('div');
            modal.id = 'dz-rename-chat-modal';
            modal.className = 'dz-modal-backdrop';
            modal.innerHTML = `
                <div class="dz-modal-card" role="dialog" aria-modal="true" aria-labelledby="dz-rename-chat-title">
                    <div class="dz-modal-header">
                        <div>
                            <h3 id="dz-rename-chat-title">Đổi tên cuộc trò chuyện</h3>
                            <p>Đặt tên ngắn gọn để dễ tìm lại trong lịch sử chat.</p>
                        </div>
                        <button type="button" class="dz-modal-close" aria-label="Đóng">
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>

                    <div class="dz-modal-body">
                        <label for="dz-rename-chat-input">Tên cuộc trò chuyện</label>
                        <input 
                            id="dz-rename-chat-input"
                            type="text"
                            maxlength="80"
                            value="${String(oldName || '').replace(/"/g, '&quot;')}"
                            placeholder="Nhập tên mới..."
                        />
                        <div class="dz-modal-error" style="display:none;"></div>
                    </div>

                    <div class="dz-modal-actions">
                        <button type="button" class="dz-btn-secondary">Hủy</button>
                        <button type="button" class="dz-btn-primary">Lưu tên</button>
                    </div>
                </div>
            `;

            document.body.appendChild(modal);

            const input = modal.querySelector('#dz-rename-chat-input');
            const errorEl = modal.querySelector('.dz-modal-error');
            const closeBtn = modal.querySelector('.dz-modal-close');
            const cancelBtn = modal.querySelector('.dz-btn-secondary');
            const saveBtn = modal.querySelector('.dz-btn-primary');

            const close = (value = null) => {
                modal.classList.add('is-closing');
                setTimeout(() => {
                    modal.remove();
                    resolve(value);
                }, 160);
            };

            const submit = () => {
                const value = input.value.trim();

                if (!value) {
                    errorEl.textContent = 'Tên cuộc trò chuyện không được để trống.';
                    errorEl.style.display = 'block';
                    input.focus();
                    return;
                }

                if (value.length > 80) {
                    errorEl.textContent = 'Tên cuộc trò chuyện tối đa 80 ký tự.';
                    errorEl.style.display = 'block';
                    input.focus();
                    return;
                }

                close(value);
            };

            closeBtn.addEventListener('click', () => close(null));
            cancelBtn.addEventListener('click', () => close(null));
            saveBtn.addEventListener('click', submit);

            input.addEventListener('input', () => {
                errorEl.style.display = 'none';
            });

            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    submit();
                }

                if (e.key === 'Escape') {
                    e.preventDefault();
                    close(null);
                }
            });

            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    close(null);
                }
            });

            setTimeout(() => {
                input.focus();
                input.select();
            }, 50);
        });
    }

    function updateChatTitleInSidebar(chatId, newTitle) {
        const historyItem =
            document.querySelector(`[data-session-id="${chatId}"]`) ||
            document.getElementById('chat-item-' + chatId);

        if (!historyItem) {
            console.warn('[RENAME] Không tìm thấy sidebar item:', chatId);
            return;
        }

        const titleEl = historyItem.querySelector('.chat-title');

        if (titleEl) {
            titleEl.textContent = newTitle;
        }

        const renameBtn = historyItem.querySelector('.rename-chat-btn');
        if (renameBtn) {
            renameBtn.dataset.chatTitle = newTitle;
        }
    }

    function updateLocalChatTitle(chatId, newTitle) {
        try {
            let savedChats = JSON.parse(localStorage.getItem('dezon_saved_chats') || '[]');

            savedChats = savedChats.map(chat => {
                const id = chat.sessionId || chat.id;
                if (id === chatId) {
                    return {
                        ...chat,
                        title: newTitle,
                    };
                }
                return chat;
            });

            localStorage.setItem('dezon_saved_chats', JSON.stringify(savedChats));

            if (Array.isArray(DezonChatData.chatSessions)) {
                DezonChatData.chatSessions = DezonChatData.chatSessions.map(chat => {
                    const id = chat.sessionId || chat.id;
                    if (id === chatId) {
                        return {
                            ...chat,
                            title: newTitle,
                        };
                    }
                    return chat;
                });
            }

            if (sessionId === chatId) {
                pendingChatTitle = newTitle;
                sessionHasTitle = true;
            }
        } catch (err) {
            console.warn('[RENAME] Không update được local title:', err);
        }
    }

    // ==========================================
    // ĐỔI TÊN CHAT
    // ==========================================
    window.renameChat = async function (id, oldName) {
        const menu = document.getElementById('menu-' + id);
        if (menu) menu.style.display = 'none';

        const newName = await openRenameChatModal(oldName);
        if (!newName) return;

        const finalName = newName.trim();

        if (!finalName || finalName === oldName) {
            return;
        }

        try {
            if (DezonChatData.isLoggedIn && DezonChatData.userInfo?.email) {
                const response = await fetch(DezonChatData.ajaxUrl + '?action=dezon_history', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        action: 'dezon_history',
                        nonce: DezonChatData.nonce,
                        method: 'POST',
                        path: 'save',
                        body: {
                            sessionId: id,
                            userId: DezonChatData.userInfo.email,
                            title: finalName,
                            messages: []
                        }
                    })
                });

                const result = await response.json().catch(() => null);

                if (!response.ok || result?.success === false) {
                    console.error('[FE] Đổi tên chat thất bại:', result);
                    showChatLockNotice?.('Không đổi tên được. Vui lòng thử lại.');
                    return;
                }
            } else {
                let savedChats = JSON.parse(localStorage.getItem('dezon_saved_chats') || '[]');

                savedChats = savedChats.map(chat => {
                    const chatStoredId = chat.sessionId || chat.id;

                    if (chatStoredId === id) {
                        return {
                            ...chat,
                            title: finalName,
                        };
                    }

                    return chat;
                });

                localStorage.setItem('dezon_saved_chats', JSON.stringify(savedChats));
            }

            updateChatTitleInSidebar(id, finalName);
            updateLocalChatTitle(id, finalName);

            if (sessionId === id) {
                isManualRenamedSession = true;
                sessionHasTitle = true;
                pendingChatTitle = finalName;
            }

            showChatLockNotice?.('Đã đổi tên cuộc trò chuyện.');

        } catch (err) {
            console.error('[FE] Lỗi đổi tên:', err);
            showChatLockNotice?.('Không đổi tên được. Vui lòng thử lại.');
        }
    };
    function disableWelcomeMode() {
    if (mainArea.classList.contains('welcome-mode')) {
        mainArea.classList.remove('welcome-mode');
        messagesBox.style.display = '';
        inputField.placeholder = "Hỏi tôi về báo giá thi công";
        
        // Ẩn hẳn Intro Section khi bắt đầu chat
        const introSection = document.getElementById('dezon-ai-intro-section');
        if(introSection) introSection.style.display = 'none';
    }
}

    window.loadOldChat = async function (id) {
        if (guardChatGenerating('đổi cuộc trò chuyện')) {
            return;
        }

        sessionId = id;
        sessionStorage.setItem('current_chat_session', id);
        localStorage.setItem('dezon_active_session', id);
        isFirstMessage = false;

        disableWelcomeMode();
        messagesBox.innerHTML = '';
    
    const loadingDiv = document.createElement('div');
    loadingDiv.style.cssText = 'text-align:center;font-size:12px;color:#9ca3af;padding:16px 0;';
    loadingDiv.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin" style="margin-right:8px;"></i> Đang tải lịch sử...';
    messagesBox.appendChild(loadingDiv);

    let loadedMessages = [];
    let fetchedFromDB = false;

    if (DezonChatData.isLoggedIn && DezonChatData.userInfo?.email) {
        try {
            const res = await fetch(DezonChatData.ajaxUrl + '?action=dezon_history', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    action: 'dezon_history',
                    nonce: DezonChatData.nonce,
                    method: 'GET',
                    path: `${id}?userId=${encodeURIComponent(DezonChatData.userInfo.email)}`
                })
            });
            const data = await res.json();
            
            if (data.messages && data.messages.length > 0) {
            loadedMessages = data.messages.map(m => {
                let cleanText = m.content || '';
                if (m.role === 'user') {
                    cleanText = cleanText.replace(/^\[HỆ THỐNG:[^\]]+\]\n?/i, '');
                }
                
                return {
                    id: m.messageId,
                    role: m.role,
                    text: cleanText,
                    quoteText: m.quoteText,
                    quoteTargetId: m.metadata?.quoteTargetId || null,
                    metadata: m.metadata || null,
                };
            });
            fetchedFromDB = true;
        }
        } catch (err) {
            console.error("[FE] Lỗi tải tin nhắn cũ:", err);
        }
    }

    const localMessages = JSON.parse(localStorage.getItem('chat_msgs_' + id) || '[]');
    const combinedMessages = fetchedFromDB ? loadedMessages : localMessages; // DB là nguồn sạch chuẩn → tránh nhân đôi local+DB

    const uniqueMessages = [];
    const seenMap = new Map();

    combinedMessages.forEach(msg => {
        if (msg.text === '__LOGIN_FOR_PDF__' || msg.content === '__LOGIN_FOR_PDF__') return;

        const text = msg.text || msg.content || '';
        const key = msg.role + '|' + text.substring(0, 120);

        if (!seenMap.has(key)) {
            seenMap.set(key, msg);
            return;
        }

        const existing = seenMap.get(key);

        const existingHasMetadata =
            existing?.metadata?.quotationData ||
            existing?.metadata?.pdfData ||
            existing?.metadata?.biddingData;

        const newHasMetadata =
            msg?.metadata?.quotationData ||
            msg?.metadata?.pdfData ||
            msg?.metadata?.biddingData;

        if (!existingHasMetadata && newHasMetadata) {
            seenMap.set(key, msg);
        }
    });

    uniqueMessages.push(...seenMap.values());

    messagesBox.innerHTML = '';
    currentMessages = uniqueMessages;
    localStorage.setItem('chat_msgs_' + sessionId, JSON.stringify(currentMessages));
    if (currentMessages.length > 0) {
        sessionHasTitle = true;
    }

    currentMessages.forEach(msg => {
        const msgId = msg.id || ('msg-' + Date.now() + '-' + Math.floor(Math.random() * 1000));

        renderMessageHTML(
            msgId,
            msg.role,
            msg.text || msg.content,
            msg.quoteText,
            msg.quoteTargetId
        );

        if (msg.role !== 'user') {
            const msgEl = document.getElementById(msgId);

            const msgText = msg.text || msg.content || '';
            const hasQuoteTable =
                /TỔNG\s+CHI\s+PHÍ\s+DỰ\s+KIẾN|Tổng khái toán|CHI PHÍ DỰ KIẾN|dz-export-btn|dz-bidding-btn/i.test(msgText);

            if (
                msg.metadata ||
                hasQuoteTable ||
                lastBiddingData ||
                lastQuotationData
            ) {
                renderSegmentSliderForMessage(msgEl, msg.metadata || {});
            }
        }
    });

    const lastBotWithSuggestions = [...currentMessages]
        .reverse()
        .find(m => m.role === 'bot' && m.metadata?.suggestedReplies?.length);

    if (lastBotWithSuggestions?.metadata?.suggestedReplies?.length) {
        lastSuggestedChips = lastBotWithSuggestions.metadata.suggestedReplies;
        renderQuickReplies(lastSuggestedChips);
    }

    loadSidebarHistory();
    loadSidebarFiles(); // PERF: load files+biddings song song lúc init, không chờ chain sau history
    scrollToBottom();
    if (window.dzMaybeResumeQC) window.dzMaybeResumeQC(); // #R: đang nhập dở wizard -> hỏi Tiếp tục/Làm lại

    if (DezonChatData.isLoggedIn && currentMessages.length > 0 && window._justLoggedIn && !window._autoExportPDF) {
    window._justLoggedIn = false;
    fetch(DezonChatData.ajaxUrl + '?action=dezon_history', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            action: 'dezon_history',
            nonce: DezonChatData.nonce,
            method: 'POST',
            path: 'save',
            body: {
                sessionId: sessionId,
                userId: DezonChatData.userInfo.email,
                title: (() => {
                    const firstUser = currentMessages.find(m => m.role === 'user');
                    const t = firstUser?.text || firstUser?.content || 'Chat mới';
                    return t.length > 25 ? t.substring(0, 25) + '...' : t;
                })(),
                messages: currentMessages.map(m => ({
                    messageId: m.id || m.messageId,
                    role: m.role,
                    content: m.text || m.content || '',
                    contentType: /<[a-z][\s\S]*>/i.test(m.text || m.content || '') ? 'html' : 'text',
                    quoteText: m.quoteText || null,
                    metadata: m.metadata || null,
                    createdAt: new Date().toISOString(),
                }))
            }
        })
    }).then(() => loadSidebarHistory());
}

    if (window._autoExportPDF || window._autoResumeDetailRequest) {
        window._autoExportPDF = false;
        window._autoResumeDetailRequest = false;

        const resumeOverlay = document.getElementById('dezon-resume-overlay');
        if (resumeOverlay) {
            resumeOverlay.style.opacity = '0';
            setTimeout(() => resumeOverlay.remove(), 300);
        }

        // Ưu tiên lấy text lệnh đã được lưu từ phiên trước, nếu không có mới Fallback
        let lastUserCommand = window._autoResumeCommand || 'Xuất file PDF báo giá cho tôi';
        
        if (!window._autoResumeCommand) {
            const userMsgs = currentMessages.filter(m => m.role === 'user');
            if (userMsgs.length > 0) {
                lastUserCommand = userMsgs[userMsgs.length - 1].text || userMsgs[userMsgs.length - 1].content;
            }
        }

    currentMessages = currentMessages.filter(m => 
        m.text !== '__LOGIN_FOR_PDF__' && m.content !== '__LOGIN_FOR_PDF__'
    );
    localStorage.setItem('chat_msgs_' + sessionId, JSON.stringify(currentMessages));

    messagesBox.innerHTML = '';
    currentMessages.forEach(msg => {
        const msgId = msg.id || ('msg-' + Date.now() + '-' + Math.floor(Math.random() * 1000));

        renderMessageHTML(
            msgId,
            msg.role,
            msg.text || msg.content,
            msg.quoteText,
            msg.quoteTargetId
        );

        if (msg.role !== 'user') {
            const msgEl = document.getElementById(msgId);

            const msgText = msg.text || msg.content || '';
            const hasQuoteTable =
                /TỔNG\s+CHI\s+PHÍ\s+DỰ\s+KIẾN|Tổng khái toán|CHI PHÍ DỰ KIẾN|dz-export-btn|dz-bidding-btn/i.test(msgText);

            if (
                msg.metadata ||
                hasQuoteTable ||
                lastBiddingData ||
                lastQuotationData
            ) {
                renderSegmentSliderForMessage(msgEl, msg.metadata || {});
            }
        }
    });

    const lastBotWithSuggestions = [...currentMessages]
        .reverse()
        .find(m => m.role === 'bot' && m.metadata?.suggestedReplies?.length);

    if (lastBotWithSuggestions?.metadata?.suggestedReplies?.length) {
        lastSuggestedChips = lastBotWithSuggestions.metadata.suggestedReplies;
        renderQuickReplies(lastSuggestedChips);
    }
    scrollToBottom();

    const lowerCmd = lastUserCommand.toLowerCase();

    if (lowerCmd.includes('excel') || lowerCmd.includes('xlsx')) {
        showTyping('exporting_excel');
    } else if (lowerCmd.includes('pdf')) {
        showTyping('exporting_pdf');
    } else {
        showTyping('calculating');
    }

    const apiRequestBody = {
        question: lastUserCommand,
        sessionId: sessionId,
        userInfo: DezonChatData.userInfo || null,
    };

    if (currentMessages.length > 0) {
        apiRequestBody.fullHistoryForSync = currentMessages;
    }

    fetch(DezonChatData.ajaxUrl + '?action=dezon_chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            action: 'dezon_chat',
            nonce: DezonChatData.nonce,
            ...apiRequestBody
        })
    })
    .then(r => r.json())
    .then(data => {
        removeTyping();
        const quotationData =
                data.aiData ||
                data.quotationData ||
                data.pdfData ||
                data.biddingData ||
                null;

            if (data.biddingData) {
                lastBiddingData = data.biddingData;
            }

            if (quotationData) {
                lastQuotationData = quotationData;
            }

            appendAndSaveMessage('bot', data.answer, null, null, {
                quotationData,
                pdfData: data.pdfData || null,
                biddingData: data.biddingData || null,
            });
        if (data.suggestedReplies?.length > 0) renderQuickReplies(data.suggestedReplies, false, data.optionsOpen || data.suggestedRepliesOther, data.optionsMulti, data.suggestedRepliesSend, data.suggestedRepliesOther ? 'Câu hỏi khác' : undefined);
        loadSidebarHistory();
    })
    .catch(() => {
        removeTyping();
        appendAndSaveMessage('bot', 'Có lỗi khi xử lý. Anh/chị thử lại nhé!');
    });
}

    if (window._autoExportFile && DezonChatData.isLoggedIn) {
        const exportType = window._autoExportFile;
        window._autoExportFile = null;
        sessionStorage.removeItem('pending_export_type');

        // Xóa tin nhắn yêu cầu đăng nhập khỏi DOM
        const loginMsg = document.getElementById('msg-login-for-export');
        if (loginMsg) loginMsg.remove();

        // Tìm nút export cuối cùng trong DOM và trigger
        setTimeout(() => {
            if (exportType === 'bidding') {
                const allBiddingBtns = messagesBox.querySelectorAll('.dz-bidding-btn');

                if (allBiddingBtns.length > 0) {
                    allBiddingBtns[allBiddingBtns.length - 1].click();
                    return;
                }

                const biddingData = getLatestBiddingDataForChip?.();

                if (biddingData) {
                    openBiddingPage(biddingData);
                    return;
                }

                appendAndSaveMessage(
                    'bot',
                    'Anh/chị đã đăng nhập thành công. Tuy nhiên em chưa tìm thấy dữ liệu báo giá để gửi mời thầu. Vui lòng tạo lại báo giá hoặc bấm lại nút Gửi mời thầu nhé.'
                );
                return;
            }

            const allExportBtns = messagesBox.querySelectorAll('.dz-export-btn');

            for (let i = allExportBtns.length - 1; i >= 0; i--) {
                const btn = allExportBtns[i];
                const t = btn.dataset.exportType || '';

                if (exportType === 'pdf' && (t === 'summary' || t === 'detail-pdf')) {
                    btn.click();
                    break;
                }

                if (exportType === 'excel' && (t === 'summary-excel' || t === 'detail-excel')) {
                    btn.click();
                    break;
                }
            }
        }, 800);
    }
};

    function formatVndNumber(value) {
        if (value === undefined || value === null || value === '') return '';

        const number = Number(String(value).replace(/[^\d]/g, ''));

        if (!Number.isFinite(number) || number <= 0) {
            return String(value);
        }

        return number.toLocaleString('vi-VN') + ' VNĐ';
    }

    const DZ_PROJECT_SEGMENTS = [
        { code: 'C5', label: 'C5 - Siêu tiết kiệm', name: 'Siêu tiết kiệm', templateGroup: 'C', unitPriceMillion: 3.8912 },
        { code: 'C4', label: 'C4 - Tiết kiệm', name: 'Tiết kiệm', templateGroup: 'C', unitPriceMillion: 4.3776 },
        { code: 'C3', label: 'C3 - Phổ thông', name: 'Phổ thông', templateGroup: 'C', unitPriceMillion: 4.864 },
        { code: 'C2', label: 'C2 - Phổ thông linh hoạt', name: 'Phổ thông linh hoạt', templateGroup: 'C', unitPriceMillion: 6.08 },
        { code: 'C1', label: 'C1 - Tiêu chuẩn', name: 'Tiêu chuẩn', templateGroup: 'C', unitPriceMillion: 7.6 },
        { code: 'C',  label: 'C - Tiêu chuẩn', name: 'Tiêu chuẩn', templateGroup: 'C', unitPriceMillion: 9.5 },
        { code: 'B',  label: 'B - Tối ưu', name: 'Tối ưu', templateGroup: 'B', unitPriceMillion: 12.7 },
        { code: 'B1', label: 'B1 - Tối ưu', name: 'Tối ưu', templateGroup: 'B', unitPriceMillion: 13.97 },
        { code: 'B2', label: 'B2 - Trung cấp', name: 'Trung cấp', templateGroup: 'B', unitPriceMillion: 15.367 },
        { code: 'A',  label: 'A - Trung cao', name: 'Trung cao', templateGroup: 'A', unitPriceMillion: 22 },
        { code: 'A1', label: 'A1 - Cao cấp', name: 'Cao cấp', templateGroup: 'A', unitPriceMillion: 24.2 },
        { code: 'A2', label: 'A2 - Siêu cao cấp', name: 'Siêu cao cấp', templateGroup: 'A', unitPriceMillion: 26.62 },
    ];

function dzNumber(value) {
    if (value === undefined || value === null || value === '') return 0;

    if (typeof value === 'number') return value;

    const raw = String(value).trim();

    // Nếu là khoảng giá "23.466.256.000 - 31.748.464.000 VNĐ"
    // lấy số đầu để làm mốc so sánh
    const firstNumber = raw.match(/[\d.,]+/);
    if (!firstNumber) return 0;

    const normalized = firstNumber[0].replace(/[^\d]/g, '');
    const number = Number(normalized);

    return Number.isFinite(number) ? number : 0;
}

function dzFormatVndFull(value) {
    const number = dzNumber(value);
    if (!number) return '';

    return number.toLocaleString('vi-VN') + ' VNĐ';
}

function dzFormatVndShort(value) {
    const number = dzNumber(value);
    if (!number) return '—';

    if (number >= 1_000_000_000) {
        const billion = number / 1_000_000_000;
        return billion.toLocaleString('vi-VN', {
            maximumFractionDigits: 2,
        }) + ' tỷ';
    }

    if (number >= 1_000_000) {
        const million = number / 1_000_000;
        return million.toLocaleString('vi-VN', {
            maximumFractionDigits: 1,
        }) + ' triệu';
    }

    return number.toLocaleString('vi-VN') + ' VNĐ';
}

function dzFormatMillion(value) {
    const number = Number(value);
    if (!Number.isFinite(number)) return '';

    return number.toLocaleString('vi-VN', {
        maximumFractionDigits: 4,
    });
}

function dzPickQuoteValue(data = {}) {
    return (
        data?.project_value ||
        data?.projectValue ||
        data?.totalRaw ||
        data?.meta?.totalRaw ||
        data?.estimatedBaseTotal ||
        data?.estimatedTotal ||
        ''
    );
}

function dzGetCurrentQuoteSummary(data = {}) {
    const segment =
        getSegmentFromQuoteData(data) ||
        DZ_PROJECT_SEGMENTS.find(s => s.code === 'C3');

    const area =
        data?.dt_bao_gia_xay_dung ||
        data?.floor_area ||
        data?.total_floor ||
        data?.meta?.dtBaoGiaXayDung ||
        data?.customerData?.totalArea ||
        '';

    const rawValue = dzPickQuoteValue(data);
    const projectValue = dzNumber(rawValue);

    return {
        segment,
        area,
        projectValue,
        rawValue,
    };
}

function dzGetInitialQuoteBaseline(currentSummary) {
    const key = 'dezon_quote_baseline_' + sessionId;

    let saved = null;

    try {
        saved = JSON.parse(localStorage.getItem(key) || 'null');
    } catch (e) {
        saved = null;
    }

    if (
        saved &&
        saved.initialSegmentCode &&
        Number(saved.initialProjectValue) > 0
    ) {
        return saved;
    }

    const baseline = {
        initialSegmentCode: currentSummary.segment?.code || '',
        initialUnitPriceMillion: currentSummary.segment?.unitPriceMillion || '',
        initialProjectValue: currentSummary.projectValue || 0,
        createdAt: new Date().toISOString(),
    };

    localStorage.setItem(key, JSON.stringify(baseline));

    return baseline;
}

function dzGetSegmentPercent(code) {
    const index = DZ_PROJECT_SEGMENTS.findIndex(s => s.code === code);
    if (index < 0) return 0;

    return (index / (DZ_PROJECT_SEGMENTS.length - 1)) * 100;
}

function dzGetChangePercent(currentValue, initialValue) {
    const current = Number(currentValue);
    const initial = Number(initialValue);

    if (!Number.isFinite(current) || !Number.isFinite(initial) || initial <= 0) {
        return 0;
    }

    return Math.round(((current - initial) / initial) * 100);
}

    function getSegmentFromQuoteData(data = {}) {
        const code =
            data?.segment_code ||
            data?.segmentCode ||
            data?.budget_level ||
            data?.budgetLevel ||
            data?.meta?.segmentCode ||
            data?.meta?.budgetLevel ||
            '';

        return DZ_PROJECT_SEGMENTS.find(s => s.code === code) || null;
    }

    function getQuoteDataFromMetadata(metadata = {}) {
        return (
            metadata?.biddingData ||
            metadata?.quotationData ||
            metadata?.pdfData ||
            metadata?.calculatedData ||
            metadata?.quotationData?.biddingData ||
            metadata?.pdfData?.biddingData ||
            lastBiddingData ||
            lastQuotationData ||
            (() => {
                try {
                    return JSON.parse(localStorage.getItem('dezon_last_bidding_data_' + sessionId) || 'null');
                } catch (e) {
                    return null;
                }
            })() ||
            (() => {
                try {
                    return JSON.parse(localStorage.getItem('dezon_last_pdf_data_' + sessionId) || 'null');
                } catch (e) {
                    return null;
                }
            })() ||
            null
        );
    }

    // #S: Fallback để slider 12 phân khúc LUÔN hiện khi tin nhắn có bảng báo giá
    // nhưng metadata/global đều thiếu. Số TỔNG lấy thẳng từ bảng (backend đã tính
    // theo công thức Excel gốc) nên không sai; mã phân khúc suy ra từ DOM, không rõ thì mặc định C3.
    function dzBuildSliderFallbackFromDom(botContent) {
        try {
            const txt = (botContent.textContent || '').replace(/ /g, ' ');
            if (!/T[ỔO]NG\s+CHI\s+PH[ÍI]\s+D[ỰU]\s+KI[ẾE]N|T[ổo]ng\s+kh[áa]i\s+to[áa]n|CHI\s+PH[ÍI]\s+D[ỰU]\s+KI[ẾE]N/i.test(txt)) return null;
            let total = 0;
            const m = txt.match(/(?:T[ỔO]NG\s+CHI\s+PH[ÍI]\s+D[ỰU]\s+KI[ẾE]N|T[ổo]ng\s+kh[áa]i\s+to[áa]n)[^\d]{0,40}([\d.]{4,}(?:\s*[-–]\s*[\d.]{4,})?)/i);
            if (m) total = dzNumber(m[1]);
            if (!(total > 0)) return null; // không đọc được tổng thật -> không hiện slider rỗng
            let code = '';
            const cm = txt.match(/m[ãa]\s*[:\s]*(C5|C4|C3|C2|C1|B2|B1|A2|A1|A|B|C)\b/i);
            if (cm) code = cm[1].toUpperCase();
            if (!code) {
                const hit = DZ_PROJECT_SEGMENTS.filter(s => txt.includes(s.name));
                const names = new Set(hit.map(s => s.name));
                if (hit.length && names.size === 1) code = hit[0].code; // chỉ nhận khi tên map 1-1
            }
            if (!code) code = 'C3';
            return { segment_code: code, project_value: total, _sliderFallback: true, customerData: {} };
        } catch (e) { return null; }
    }
    // ==========================================
    // CHIP DEFINITIONS
    // ==========================================
    const DEFAULT_CHIPS = ['Báo giá thi công', 'Biệt thự', 'Căn hộ', 'Nhà phố', 'F&B', 'Office', 'Khách sạn'];

    const POST_CALCULATION_CHIPS = [
        'Gửi mời thầu',
        'Xem chi tiết Phần thô',
        'Xem chi tiết Hoàn thiện cơ bản',
        'Xem chi tiết Nội thất liền tường',
        'Tăng ngân sách',
        'Giảm ngân sách',
    ];

    const QUOTE_DETAIL_CHIPS = [
        'Gửi mời thầu',
        'Chi tiết hơn',
        'Gợi ý thêm nhà thầu',
        'Tăng ngân sách',
        'Giảm ngân sách',
        'Bỏ hạng mục này',
        'So sánh nhà thầu',
        'Phân tích rủi ro',
        'Tư vấn chuyên sâu',
    ];

    const CHIP_TO_MESSAGE = {
    'Báo giá thi công': 'Tôi muốn hỏi về báo giá thi công',
        'Xem thêm báo giá tương tự': 'Tôi muốn xem Báo giá dự án tương tự',
        'Xem chi tiết Phần thô': 'Bóc tách chi tiết hơn phần Phần thô cho mình nhé',
        'Xem chi tiết Hoàn thiện cơ bản': 'Bóc tách chi tiết hơn phần Hoàn thiện cơ bản cho mình nhé',
        'Xem chi tiết Nội thất liền tường': 'Bóc tách chi tiết hơn phần Nội thất liền tường cho mình nhé',
        'Tăng ngân sách': 'Mình muốn tăng ngân sách, nâng cấp vật liệu',
        'Giảm ngân sách': 'Mình muốn giảm ngân sách',
        'Chi tiết hơn': 'Chi tiết hơn phần này cho mình xem',
        'Gợi ý thêm nhà thầu': 'Gợi ý thêm nhà thầu cho hạng mục này',
        'Bỏ hạng mục này': 'Tính toán lại nếu bỏ hạng mục này',
        'So sánh nhà thầu': 'So sánh các nhà thầu cho hạng mục này',
        'Phân tích rủi ro': 'Phân tích rủi ro của hạng mục này',
        'Tư vấn chuyên sâu': 'Tư vấn chuyên sâu thêm về hạng mục này',
        'Gửi mời thầu': 'Gửi mời thầu cho hạng mục này',
        'Xuất file Excel': 'Xuất file Excel báo giá cho tôi',
    };

    function getLatestBiddingDataForChip() {
        // Ưu tiên lấy từ bot message mới nhất có metadata,
        // vì message đó đang chứa table mới nhất.
        for (let i = currentMessages.length - 1; i >= 0; i--) {
            const msg = currentMessages[i];
            const metadata = msg.metadata || {};

            if (!metadata.biddingData && !metadata.quotationData && !metadata.pdfData) {
                continue;
            }

            const msgId = msg.id || msg.messageId;
            const msgEl = msgId ? document.getElementById(msgId) : null;

            const sourceData =
                metadata.biddingData ||
                metadata.quotationData ||
                metadata.pdfData;

            return normalizeBiddingDataForForm(sourceData, msgEl || document);
        }

        // Sau đó mới fallback lastQuotationData
        if (lastQuotationData) {
            return normalizeBiddingDataForForm(lastQuotationData, document);
        }

        // Cuối cùng mới fallback lastBiddingData
        if (lastBiddingData) {
            return normalizeBiddingDataForForm(lastBiddingData, document);
        }

        // Fallback localStorage
        try {
            const savedBiddingData = JSON.parse(
                localStorage.getItem('dezon_last_bidding_data_' + sessionId) || 'null'
            );

            if (savedBiddingData) {
                return normalizeBiddingDataForForm(savedBiddingData, document);
            }
        } catch (e) {}

        try {
            const savedPdfData = JSON.parse(
                localStorage.getItem('dezon_last_pdf_data_' + sessionId) || 'null'
            );

            if (savedPdfData) {
                return normalizeBiddingDataForForm(savedPdfData, document);
            }
        } catch (e) {}

        return null;
    }

    function renderSegmentSliderForMessage(msgEl, metadata = {}) {
        if (!msgEl || !metadata) return;

        // #11: mobile giảm cỡ chữ 2 ô "Tổng khái toán" / "Không đổi" để không xuống dòng.
        if (!document.getElementById('dz-segment-mobile-style')) {
            const st = document.createElement('style');
            st.id = 'dz-segment-mobile-style';
            st.textContent = '@media(max-width:480px){.dz-segment-total-main,.dz-segment-change-main{font-size:22px!important;white-space:nowrap}.dz-segment-change-main{gap:6px!important}}';
            document.head.appendChild(st);
        }

        const botContent = msgEl.querySelector('.bot-content');
        if (!botContent) return;

        if (botContent.querySelector('.dz-segment-slider-card')) return;

        let quoteData = getQuoteDataFromMetadata(metadata);

        if (!quoteData) {
            // #S: thiếu metadata/global -> thử dựng từ bảng báo giá trong DOM để slider LUÔN hiện.
            quoteData = dzBuildSliderFallbackFromDom(botContent);
        }

        if (!quoteData) {
            // Thực sự không có bảng báo giá trong tin nhắn -> bỏ qua (không hiển thị slider rỗng).
            return;
        }

        const currentSummary = dzGetCurrentQuoteSummary(quoteData);
        const currentSegment = currentSummary.segment;

        if (!currentSegment) {
            console.warn('[SEGMENT SLIDER] Missing currentSegment', {
                messageId: msgEl.id,
                quoteData,
                currentSummary,
            });
            return;
        }

        const currentIndex = DZ_PROJECT_SEGMENTS.findIndex(s => s.code === currentSegment.code);
        if (currentIndex < 0) return;

        const sliderMaxIndex = Math.max(DZ_PROJECT_SEGMENTS.length - 1, 1);
        const thumbWidth = 20;

        const baseline = dzGetInitialQuoteBaseline(currentSummary);

        const initialSegment =
            DZ_PROJECT_SEGMENTS.find(s => s.code === baseline.initialSegmentCode) ||
            currentSegment;

        const initialPercent = dzGetSegmentPercent(initialSegment.code);
        const currentPercent = dzGetSegmentPercent(currentSegment.code);
        /* Moc "Bao gia de xuat" co dinh theo phuong an ban dau (baseline), point keo moi di chuyen */
        const arrowPercent = initialPercent;
        const arrowOffsetPx = (thumbWidth / 2) - (arrowPercent / 100) * thumbWidth;
        const changePercent = dzGetChangePercent(
            currentSummary.projectValue,
            baseline.initialProjectValue
        );

        const isIncrease = changePercent > 0;
        const isDecrease = changePercent < 0;

        const changeIcon = isIncrease
            ? '<i class="fa-solid fa-arrow-trend-up"></i>'
            : isDecrease
                ? '<i class="fa-solid fa-arrow-trend-down"></i>'
                : '<i class="fa-solid fa-arrow-right-long"></i>';

        // Tăng ngân sách → ĐỎ (cảnh báo chi phí tăng); Giảm → XANH (tiết kiệm).
        const changeColor = isIncrease
            ? '#b42318'
            : isDecrease
                ? '#2f6b2f'
                : '#374151';

        const changeAbsPercent = Math.abs(Number(changePercent || 0));

        const changeText =
            changeAbsPercent === 0
                ? 'Không đổi'
                : isIncrease
                    ? `Tăng ${changeAbsPercent}%`
                    : `Giảm ${changeAbsPercent}%`;

        const totalLabel = dzFormatVndShort(currentSummary.projectValue);
        const unitPriceLabel = dzFormatMillion(currentSegment.unitPriceMillion);

        const projectInfo = quoteData || {};
        const customerData = projectInfo.customerData || {};

        const dzInfoValue = (value) => {
            if (value === null || value === undefined || value === '') return '—';
            return String(value);
        };

        const dzAreaValue = (value) => {
            if (value === null || value === undefined || value === '') return '—';
            const text = String(value);
            return /m²|m2/i.test(text) ? text : `${text} m²`;
        };

        const infoCustomerName =
            customerData.name ||
            projectInfo.customer_name ||
            projectInfo.customerName ||
            '—';

        const infoTotalArea =
            projectInfo.meta?.dtBaoGiaXayDung ||
            projectInfo.dt_bao_gia_xay_dung ||
            projectInfo.total_floor ||
            projectInfo.totalFloor ||
            customerData.totalArea ||
            '—';

        const infoUsableArea =
            projectInfo.meta?.dtSuDung ||
            projectInfo.dt_su_dung ||
            customerData.dtSuDung ||
            '—';

        const dzBuildScaleText = () => {
            const rawScale =
                customerData.scale ||
                projectInfo.scale ||
                projectInfo.project_scale ||
                '';

            const roofType =
                projectInfo.maiType ||
                projectInfo.roofType ||
                projectInfo.roof_type ||
                customerData.maiType ||
                customerData.roofType ||
                '';

            const setbackText =
                projectInfo.khoangLui ||
                projectInfo.khoang_lui ||
                projectInfo.setbackInfo ||
                projectInfo.setbackText ||
                customerData.khoangLui ||
                customerData.khoang_lui ||
                customerData.setbackInfo ||
                customerData.setbackText ||
                (projectInfo.setback ? `lùi ${projectInfo.setback}m` : '') ||
                (customerData.setback ? `lùi ${customerData.setback}m` : '') ||
                '';

            const hasRoof =
                projectInfo.hasMai === true ||
                projectInfo.hasRoof === true ||
                Boolean(roofType);

            const roofText = hasRoof
                ? (roofType ? roofType : 'có mái')
                : '';

            let scaleText = '';

            // Ưu tiên scale từ backend/PDF nếu đã có dạng chuẩn
            if (rawScale && !/^\d+\s*[x×]\s*\d+/i.test(rawScale)) {
                scaleText = rawScale;
            } else {
                const floors = Number(
                    projectInfo.floors ||
                    projectInfo.num_floors ||
                    projectInfo.numFloors ||
                    customerData.floors ||
                    0
                );

                if (floors === 1) {
                    scaleText = '1 tầng, 1 trệt';
                } else if (floors > 1) {
                    scaleText = `${floors} tầng, 1 trệt ${floors - 1} lầu`;
                } else {
                    scaleText = '—';
                }
            }

            const extraParts = [];

            if (roofText) {
                extraParts.push(roofText);
            }

            if (setbackText) {
                extraParts.push(setbackText);
            }

            if (extraParts.length && scaleText !== '—') {
                return `${scaleText}, ${extraParts.join(', ')}`;
            }

            if (extraParts.length) {
                return extraParts.join(', ');
            }

            return scaleText;
        };
        const infoScale = dzBuildScaleText();

        const infoNeed =
            customerData.needs ||
            projectInfo.needs ||
            projectInfo.project_need ||
            'Xây mới';

        const infoSegment =
            currentSegment?.name ||
            projectInfo.segmentLabel ||
            projectInfo.segment_label ||
            projectInfo.segmentName ||
            projectInfo.segment_name ||
            '—';

        const _dgPt = String((typeof projectInfo!=='undefined' && (projectInfo.project_type||projectInfo.projectType)) || (typeof customerData!=='undefined' && customerData.project_type) || '').toLowerCase();
        const _dgFitout = /f\s*&?\s*b|fnb|office|v[aă]n\s*ph[oò]ng|c[aă]n\s*h[oộ]|kh[aá]ch\s*s[aạ]n|hotel|resort/.test(_dgPt);
        const _dgHeading = _dgFitout ? 'Đơn giá (thi công & hoàn thiện nội thất)' : 'Đơn giá (thiết kế thi công trọn gói kiến trúc & nội thất)';
        const projectInfoHtml = `
            <div class="dz-project-info-wrapper" style="
                display:grid;
                grid-template-columns:1fr 1fr;
                gap:10px;
                margin:0 0 18px 0;
            ">
                <div class="dz-project-info-box" style="
                    padding:10px 12px;
                    border-radius:12px;
                    background:#f4f2ec;
                    color:#111827;
                    font-size:12px;
                    line-height:1.35;
                    min-width:0;
                ">
                    <div style="
                        display:grid;
                        grid-template-columns:auto 1fr;
                        column-gap:14px;
                        row-gap:4px;
                        align-items:start;
                    ">
                        <div style="font-weight:800;">Khách hàng</div>
                        <div>${dzInfoValue(infoCustomerName)}</div>

                        <div style="font-weight:800;">Tổng diện tích sử dụng (m2)</div>
                        <div>${dzAreaValue(infoUsableArea)}</div>

                        <div style="font-weight:800;">Diện tích báo giá xây dựng (m2)</div>
                        <div>${dzAreaValue(infoTotalArea)}</div>

                        <div style="
                            grid-column:1 / -1;
                            font-size:11px;
                            font-style:italic;
                            color:#6b7280;
                            margin-top:1px;
                        ">
                            (Đã nhân hệ số)
                        </div>
                    </div>
                </div>

                <div class="dz-project-info-box" style="
                    padding:10px 12px;
                    border-radius:12px;
                    background:#f4f2ec;
                    color:#111827;
                    font-size:12px;
                    line-height:1.35;
                    min-width:0;
                ">
                    <div style="
                        display:grid;
                        grid-template-columns:auto 1fr;
                        column-gap:14px;
                        row-gap:4px;
                        align-items:start;
                    ">
                        <div style="font-weight:800;">Quy mô</div>
                        <div>${dzInfoValue(infoScale)}</div>

                        <div style="font-weight:800;">Nhu cầu</div>
                        <div>${dzInfoValue(infoNeed)}</div>

                        <div style="font-weight:800;">Phân khúc</div>
                        <div>${dzInfoValue(infoSegment)}</div>
                    </div>
                </div>
            </div>
        `;

        const card = document.createElement('div');
        card.className = 'dz-segment-slider-card';
        card.dataset.messageId = msgEl.id;

        card.innerHTML = `
            ${projectInfoHtml}

            <div style="
                margin:0 0 18px 0;
                padding:22px 22px 20px;
                border:1px solid #e5e7eb;
                border-radius:14px;
                background:#fff;
                box-shadow:0 1px 4px rgba(15,23,42,0.06);
            ">
                <div style="
                    font-size:18px;
                    font-weight:800;
                    color:#374151;
                    letter-spacing:0.02em;
                    text-transform:uppercase;
                    margin-bottom:16px;
                ">
                    ${_dgHeading}
                </div>

                <div style="
                    display:flex;
                    align-items:flex-end;
                    justify-content:space-between;
                    gap:20px;
                    margin-bottom:18px;
                ">
                    <div>
                        <span class="dz-segment-unit-main" style="
                            font-size:38px;
                            line-height:1;
                            font-weight:500;
                            color:#111827;
                            letter-spacing:-0.04em;
                        ">${unitPriceLabel}</span>
                        <span style="
                            font-size:14px;
                            color:#374151;
                            margin-left:6px;
                        ">triệu/m²</span>
                    </div>

                    <div class="dz-segment-name-main" style="
                        font-size:16px;
                        line-height:1.1;
                        font-weight:800;
                        color:#6f9365;
                        text-align:right;
                        white-space:nowrap;
                    ">
                        ${currentSegment.name}
                    </div>
                </div>

                <div style="position:relative;margin:4px 0 18px;">
                    <div style="
                        position:absolute;
                        left:0;
                        right:0;
                        top:13px;
                        height:3px;
                        background:#d9d9d9;
                        border-radius:999px;
                    "></div>

                    <input
                        type="range"
                        min="0"
                        max="${DZ_PROJECT_SEGMENTS.length - 1}"
                        step="1"
                        value="${currentIndex}"
                        class="dz-segment-slider"
                        style="
                            position:relative;
                            z-index:2;
                            width:100%;
                            height:30px;
                            cursor:pointer;
                            touch-action:none;
                            -ms-touch-action:none;
                            appearance:none;
                            -webkit-appearance:none;
                            background:transparent;
                            outline:none;
                        "
                    />

                    <div class="dz-segment-arrow" style="
                        position:absolute;
                        left:calc(${arrowPercent}% + ${arrowOffsetPx}px);
                        top:28px;
                        transform:translateX(-50%);
                        font-size:15px;
                        color:#111827;
                        pointer-events:none;
                        line-height:1;
                    ">▼</div>
                </div>

                <style>
                    .dz-segment-slider-card input[type="range"]::-webkit-slider-thumb {
                        -webkit-appearance: none;
                        appearance: none;
                        width: 20px;
                        height: 20px;
                        border-radius: 50%;
                        background: #fff;
                        border: 1px solid #d1d5db;
                        box-shadow: 0 1px 4px rgba(0,0,0,0.15);
                        cursor: pointer;
                        margin-top: 5px;
                    }

                    .dz-segment-slider-card input[type="range"]::-moz-range-thumb {
                        width: 20px;
                        height: 20px;
                        border-radius: 50%;
                        background: #fff;
                        border: 1px solid #d1d5db;
                        box-shadow: 0 1px 4px rgba(0,0,0,0.15);
                        cursor: pointer;
                    }

                    .dz-segment-slider-card input[type="range"]::-webkit-slider-runnable-track {
                        height: 30px;
                        background: transparent;
                    }

                    .dz-segment-slider-card input[type="range"]::-moz-range-track {
                        height: 30px;
                        background: transparent;
                    }

                    @media (max-width: 768px) {
                        .dz-project-info-wrapper {
                            grid-template-columns: 1fr !important;
                        }

                        .dz-project-info-box {
                            font-size: 11px !important;
                        }
                    }
                </style>

                <div style="
                    position:relative;
                    height:32px;
                    border-radius:8px;
                    background:linear-gradient(90deg, #e7f3d9 0%, #f3ead0 52%, #ff8e91 100%);
                    overflow:visible;
                    margin-top:14px;
                ">
                <div style="
                    position:absolute;
                    left:${initialPercent}%;
                    top:0;
                    height:32px;
                    transform:translateX(-50%);
                    display:flex;
                    align-items:center;
                    justify-content:center;
                    pointer-events:none;
                    z-index:2;
                ">
                    <svg width="14" height="34" viewBox="0 0 14 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M7 1V29M7 29L2.5 24.5M7 29L11.5 24.5"
                            stroke="rgba(55,65,81,0.75)"
                            stroke-width="1.4"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                    </svg>
                </div>

                <div style="
                    position:absolute;
                    left:calc(${initialPercent}% - 70px);
                    top:38px;
                    width:140px;
                    text-align:center;
                    font-size:13px;
                    color:#374151;
                    white-space:nowrap;
                ">
                    Báo giá đề xuất
                </div>
                </div>

                <div style="
                    display:flex;
                    justify-content:space-between;
                    gap:12px;
                    margin-top:44px;
                    font-size:13px;
                    color:#6b7280;
                ">
                    <span>Siêu tiết kiệm</span>
                    <span>Trung cấp thị trường</span>
                    <span>Siêu sang</span>
                </div>

                <div style="
                    display:grid;
                    grid-template-columns:1fr 1fr;
                    gap:14px;
                    margin-top:26px;
                ">
                    <div style="
                        background:#f4f2ec;
                        border-radius:16px;
                        padding:18px 22px;
                        min-height:82px;
                    ">
                    <div style="
                        display:flex;
                        align-items:center;
                        gap:7px;
                        font-size:14px;
                        color:#111827;
                        margin-bottom:8px;
                    ">
                        <svg
                        width="20"
                        height="20"
                        viewBox="0 0 640 640"
                        xmlns="http://www.w3.org/2000/svg"
                        style="
                            width:20px;
                            height:20px;
                            color:#4b5563;
                            fill:currentColor;
                            flex-shrink:0;
                            display:block;
                        "
                    >
                        <path d="M304 70.1C313.1 61.9 326.9 61.9 336 70.1L568 278.1C577.9 286.9 578.7 302.1 569.8 312C560.9 321.9 545.8 322.7 535.9 313.8L527.9 306.6L527.9 511.9C527.9 547.2 499.2 575.9 463.9 575.9L175.9 575.9C140.6 575.9 111.9 547.2 111.9 511.9L111.9 306.6L103.9 313.8C94 322.6 78.9 321.8 70 312C61.1 302.2 62 287 71.8 278.1L304 70.1zM320 120.2L160 263.7L160 512C160 520.8 167.2 528 176 528L224 528L224 424C224 384.2 256.2 352 296 352L344 352C383.8 352 416 384.2 416 424L416 528L464 528C472.8 528 480 520.8 480 512L480 263.7L320 120.3zM272 528L368 528L368 424C368 410.7 357.3 400 344 400L296 400C282.7 400 272 410.7 272 424L272 528z"/>
                    </svg>
                        <span>Tổng khái toán</span>
                    </div>

                        <div class="dz-segment-total-main" style="
                            font-size:30px;
                            line-height:1.1;
                            font-weight:800;
                            color:#000;
                        ">
                            ${totalLabel}
                        </div>
                    </div>

                    <div style="
                        background:#f4f2ec;
                        border-radius:16px;
                        padding:18px 22px;
                        min-height:82px;
                    ">
                        <div style="
                            display:flex;
                            align-items:center;
                            gap:8px;
                            font-size:14px;
                            color:#111827;
                            margin-bottom:8px;
                        ">
                            <span class="dz-segment-compare-arrow">
                                <i class="fa-solid fa-arrow-right-long"></i>
                            </span>
                            <span>So với báo giá đề xuất lần đầu</span>
                        </div>

                        <div class="dz-segment-change-main" style="
                            display:flex;
                            align-items:center;
                            gap:8px;
                            font-size:30px;
                            line-height:1.1;
                            font-weight:800;
                            color:${changeColor};
                        ">
                            <span class="dz-segment-change-icon">${changeIcon}</span>
                            <span>${changeText}</span>
                        </div>
                    </div>
                </div>

                <div class="dz-segment-slider-status" style="
                    display:none;
                    font-size:12px;
                    color:#6b7280;
                    margin-top:14px;
                ">
                    Đang tính lại báo giá...
                </div>
            </div>
        `;

        botContent.prepend(card);

        const slider = card.querySelector('.dz-segment-slider');
        const unitMain = card.querySelector('.dz-segment-unit-main');
        const nameMain = card.querySelector('.dz-segment-name-main');
        const arrow = card.querySelector('.dz-segment-arrow');

        slider.addEventListener('input', function () {
            const selected = DZ_PROJECT_SEGMENTS[Number(this.value)];
            if (!selected) return;

            unitMain.textContent = dzFormatMillion(selected.unitPriceMillion);
            nameMain.textContent = selected.name;

            /* Moc "Bao gia de xuat" giu nguyen vi tri baseline khi keo point */

            /* B live delta: so voi phuong an dau khi keo (client-side uoc tinh; tha ra recalc chinh xac) */
            try {
                var _sel = DZ_PROJECT_SEGMENTS[Number(this.value)];
                var _iu = (typeof initialSegment !== 'undefined' && initialSegment && initialSegment.unitPriceMillion) || (_sel && _sel.unitPriceMillion) || 0;
                var _pct = (_iu && _sel) ? Math.round(((_sel.unitPriceMillion - _iu) / _iu) * 100) : 0;
                var _cm = card.querySelector('.dz-segment-change-main');
                var _ci = card.querySelector('.dz-segment-change-icon');
                var _ct = _cm && _cm.querySelector('span:last-child');
                var _up = _pct > 0, _dn = _pct < 0;
                if (_cm) _cm.style.color = _up ? '#b42318' : (_dn ? '#2f6b2f' : '#374151');
                if (_ci) _ci.innerHTML = _up ? '<i class="fa-solid fa-arrow-trend-up"></i>' : (_dn ? '<i class="fa-solid fa-arrow-trend-down"></i>' : '<i class="fa-solid fa-arrow-right-long"></i>');
                if (_ct) _ct.textContent = (_pct === 0) ? 'Không đổi' : (_up ? ('Tăng ~' + Math.abs(_pct) + '%') : ('Giảm ~' + Math.abs(_pct) + '%'));
            } catch(e){}
        });

        slider.addEventListener('change', function () {
            const selected = DZ_PROJECT_SEGMENTS[Number(this.value)];
            if (!selected) return;

            recalculateSegmentFromSlider(selected.code, card);
        });
    }

    // #B1: Tăng/Giảm ngân sách bằng recalc deterministic (giữ diện tích/setback từ báo giá gốc).
    function dzAdjustBudgetDeterministic(dir) {
        if (guardChatGenerating('điều chỉnh ngân sách')) return;
        // Phân khúc hiện tại: ưu tiên slider mới nhất trên trang, fallback quote gần nhất.
        let curIdx = -1;
        const sliders = document.querySelectorAll('.dz-segment-slider');
        const lastSlider = sliders.length ? sliders[sliders.length - 1] : null;
        if (lastSlider && lastSlider.value !== '') curIdx = Number(lastSlider.value);
        if (!(curIdx >= 0)) {
            const seg = getSegmentFromQuoteData(getLatestQuotationDataForPDF() || {});
            if (seg) curIdx = DZ_PROJECT_SEGMENTS.findIndex(s => s.code === seg.code);
        }
        if (!(curIdx >= 0)) {
            // Không xác định được phân khúc -> fallback luồng cũ (LLM) để không kẹt.
            inputField.value = dir > 0 ? 'Mình muốn tăng ngân sách, nâng cấp vật liệu' : 'Mình muốn giảm ngân sách';
            inputField.dispatchEvent(new Event('input'));
            return;
        }
        const newIdx = Math.min(Math.max(curIdx + dir, 0), DZ_PROJECT_SEGMENTS.length - 1);
        if (newIdx === curIdx) {
            appendAndSaveMessage('bot', dir > 0
                ? 'Dạ, hiện báo giá đang ở phân khúc cao nhất rồi ạ. Nếu cần, anh/chị có thể kéo thanh trượt để xem các mức khác nhé.'
                : 'Dạ, hiện báo giá đang ở phân khúc thấp nhất (tiết kiệm nhất) rồi ạ.');
            return;
        }
        const lastCard = lastSlider ? lastSlider.closest('.dz-segment-slider-card') : null;
        recalculateSegmentFromSlider(DZ_PROJECT_SEGMENTS[newIdx].code, lastCard);
    }

    async function recalculateSegmentFromSlider(segmentCode, sliderCard) {
        if (guardChatGenerating('điều chỉnh phân khúc')) {
            return;
        }

        const selected = DZ_PROJECT_SEGMENTS.find(s => s.code === segmentCode);
        if (!selected) return;

        const statusEl = sliderCard?.querySelector('.dz-segment-slider-status');
        const slider = sliderCard?.querySelector('.dz-segment-slider');

        try {
            if (statusEl) {
                statusEl.style.display = 'block';
                statusEl.textContent = `Đang tính lại báo giá theo ${selected.label}...`;
            }

            if (slider) slider.disabled = true;

            setChatGeneratingState(true, 'Đang tính lại báo giá theo phân khúc mới…');

            const response = await fetch(DezonChatData.ajaxUrl + '?action=dezon_recalculate_segment', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    action: 'dezon_recalculate_segment',
                    nonce: DezonChatData.nonce,
                    sessionId,
                    segmentCode,
                    userInfo: (DezonChatData.isLoggedIn && DezonChatData.userInfo) ? DezonChatData.userInfo : null,
                }),
            });

            const data = await response.json().catch(() => null);


            if (!response.ok || data?.success === false || !data?.ok) {
                const errorPayload = data?.data || data || {};

                throw new Error(
                    errorPayload?.message ||
                    errorPayload?.error ||
                    'Không tính lại được báo giá.'
                );
            }

            const quotationData =
                data.aiData ||
                data.quotationData ||
                data.pdfData ||
                data.biddingData ||
                data.calculatedData ||
                null;

            if (data.biddingData) {
                lastBiddingData = data.biddingData;

                localStorage.setItem(
                    'dezon_last_bidding_data_' + sessionId,
                    JSON.stringify(data.biddingData)
                );
            }

            if (quotationData) {
                lastQuotationData = quotationData;

                localStorage.setItem(
                    'dezon_last_pdf_data_' + sessionId,
                    JSON.stringify(quotationData)
                );
            }

            const replacementMetadata = {
                quotationData,
                pdfData: data.pdfData || null,
                biddingData: data.biddingData || null,
                calculatedData: data.calculatedData || null,
            };

            const targetMessageId =
                sliderCard?.dataset?.messageId ||
                sliderCard?.closest('.message-row')?.id ||
                null;

            const replaced = replaceBotMessageContent(
                targetMessageId,
                data.answer,
                replacementMetadata,
                true
            );

            if (!replaced) {
                appendAndSaveMessage('bot', data.answer, null, null, replacementMetadata);
            }

            if (data.suggestedReplies?.length > 0) {
                renderQuickReplies(data.suggestedReplies, true, data.optionsOpen || data.suggestedRepliesOther, data.optionsMulti, data.suggestedRepliesSend, data.suggestedRepliesOther ? 'Câu hỏi khác' : undefined);
            }

            /* _dzKeepSlider: giữ message slider trong tầm nhìn, không nhảy xuống đáy */
            /* _dzKeepSlider off: recalc giu nguyen vi tri, khong scroll */

        } catch (err) {
            console.error('[SEGMENT SLIDER RECALCULATE ERROR]', err);

            if (statusEl) {
                statusEl.style.display = 'block';
                statusEl.textContent = 'Không tính lại được báo giá. Vui lòng thử lại.';
            }

            appendAndSaveMessage(
                'bot',
                'Dạ, hiện em chưa tính lại được báo giá theo phân khúc mới. Anh/chị thử lại giúp em nhé.'
            );
        } finally {
            const latestSlider = sliderCard?.querySelector('.dz-segment-slider');
            if (latestSlider) latestSlider.disabled = false;

            setChatGeneratingState(false);
            checkInputState();
        }
    }

    function handleBiddingChipClick() {
        clearQuoteUI();

        const biddingData = getLatestBiddingDataForChip();

        if (!biddingData) {
            alert('Không tìm thấy dữ liệu báo giá để gửi mời thầu. Vui lòng tạo báo giá trước.');
            return;
        }

        openBiddingPage(biddingData);
    }

    // ==========================================
    // RENDER QUICK REPLIES (CHIPS)
    // ==========================================
    // Hàng card ẢNH dự án mẫu (cuộn ngang) — mỗi card: ảnh + tên, bấm mở link dự án.
    // Render inline sau tin nhắn bot (append vào #messages-box).
    // Khung câu hỏi kiểu AskUserQuestion (Claude): option đánh số + mục "Khác" có ô nhập + nút Gửi.
    // single: chọn 1 rồi Gửi. multi: tick nhiều rồi Gửi. Ô "Khác" cho khách tự gõ câu hỏi.
    function renderAskCard(chips, opts) {
        opts = opts || {};
        const multi = !!opts.multi;
        const otherLabel = opts.otherLabel || 'Khác';
        if (!Array.isArray(chips) || chips.length === 0) return;
        const box = document.getElementById('messages-box');
        if (!box) return;

        const card = document.createElement('div');
        card.className = 'dz-ask-card';
        const list = document.createElement('div');
        list.className = 'dz-ask-list';

        const selected = new Set();
        let otherActive = false;
        const rows = [];

        const submitBtn = document.createElement('button');
        submitBtn.className = 'dz-ask-submit';
        submitBtn.textContent = 'Gửi';
        submitBtn.disabled = true;

        const otherInput = document.createElement('input');
        otherInput.type = 'text';
        otherInput.className = 'dz-ask-other-input';
        otherInput.placeholder = 'Nhập câu hỏi của bạn…';

        const refresh = () => {
            submitBtn.disabled = !(selected.size > 0 || (otherActive && otherInput.value.trim()));
        };

        const doSubmit = () => {
            if (guardChatGenerating('chọn gợi ý mới')) return;
            let text = '';
            if (otherActive && otherInput.value.trim()) text = otherInput.value.trim();
            else if (selected.size) text = [...selected].join(', ');
            if (!text) return;
            card.classList.add('dz-ask-done'); // khoá khung sau khi gửi
            isSendingFromChip = true;
            inputField.value = text;
            inputField.dispatchEvent(new Event('input'));
            sendMessage();
        };

        chips.forEach((chip, i) => {
            const row = document.createElement('button');
            row.className = 'dz-ask-opt';
            const lbl = document.createElement('span');
            lbl.className = 'dz-ask-lbl';
            lbl.textContent = chip;
            const num = document.createElement('span');
            num.className = 'dz-ask-num';
            num.textContent = (i + 1);
            row.appendChild(lbl);
            row.appendChild(num);
            row.onclick = () => {
                if (guardChatGenerating('chọn gợi ý mới')) return;
                if (multi) {
                    if (selected.has(chip)) { selected.delete(chip); row.classList.remove('sel'); }
                    else { selected.add(chip); row.classList.add('sel'); }
                    refresh();
                } else {
                    // chọn 1 → gửi luôn cho nhanh
                    selected.clear(); selected.add(chip);
                    doSubmit();
                }
            };
            rows.push(row);
            list.appendChild(row);
        });

        // Mục "Khác" — ô nhập tự do
        const otherRow = document.createElement('div');
        otherRow.className = 'dz-ask-opt dz-ask-other';
        const oHead = document.createElement('div');
        oHead.className = 'dz-ask-other-head';
        const oLbl = document.createElement('span');
        oLbl.className = 'dz-ask-lbl';
        oLbl.textContent = otherLabel;
        const oNum = document.createElement('span');
        oNum.className = 'dz-ask-num';
        oNum.textContent = (chips.length + 1);
        oHead.appendChild(oLbl);
        oHead.appendChild(oNum);
        otherInput.oninput = () => {
            otherActive = true;
            if (!multi) { rows.forEach(r => r.classList.remove('sel')); selected.clear(); }
            refresh();
        };
        otherInput.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); doSubmit(); } };
        otherRow.appendChild(oHead);
        otherRow.appendChild(otherInput);
        list.appendChild(otherRow);

        const footer = document.createElement('div');
        footer.className = 'dz-ask-footer';
        submitBtn.onclick = doSubmit;
        footer.appendChild(submitBtn);

        card.appendChild(list);
        card.appendChild(footer);
        box.appendChild(card);
        scrollToBottom();
    }

    // Render inline sau tin nhắn bot (append vào #messages-box).
    function renderSourceCards(cards) {
        if (!Array.isArray(cards) || cards.length === 0) return;
        const box = document.getElementById('messages-box');
        if (!box) return;
        const row = document.createElement('div');
        row.className = 'message-row bot-row dz-cards-row';
        const strip = document.createElement('div');
        strip.className = 'dz-cards-strip';
        cards.forEach(c => {
            if (!c || !c.image || !c.url) return;
            const card = document.createElement('a');
            card.className = 'dz-proj-card';
            card.href = c.url;
            card.target = '_blank';
            card.rel = 'noopener noreferrer';
            const img = document.createElement('div');
            img.className = 'dz-proj-card-img';
            img.style.backgroundImage = 'url("' + String(c.image).replace(/["\\]/g, '') + '")';
            const cap = document.createElement('div');
            cap.className = 'dz-proj-card-cap';
            cap.textContent = c.title || 'Xem dự án';
            card.appendChild(img);
            card.appendChild(cap);
            strip.appendChild(card);
        });
        if (!strip.children.length) return;
        row.appendChild(strip);
        box.appendChild(row);
        box.scrollTop = box.scrollHeight;
    }

    function renderQuickReplies(chips, skipScroll, withOther, multi, sendOnClick, otherLabel) {
        if (Array.isArray(chips) && chips.length > 0) {
            lastSuggestedChips = chips;
        }

        const welcomeChips = document.getElementById('welcome-chips');
        if (!welcomeChips) return;

        welcomeChips.innerHTML = '';

        // Chat-mode chỉ hiển thị BỘ gợi ý MỚI NHẤT: dọn khung/chip inline cũ trước khi render
        // (tránh trùng — trước đây thanh dưới tự thay bằng innerHTML='').
        if (!mainArea.classList.contains('welcome-mode')) {
            const mb = document.getElementById('messages-box');
            if (mb) mb.querySelectorAll('.dz-inline-chips-row, .dz-ask-card').forEach(el => el.remove());
        }

        // withOther (câu hỏi có lựa chọn: options / related-questions) → khung AskUserQuestion
        // (option đánh số + ô "Khác"). Chip menu/hành động (withOther=false) giữ dạng pill.
        if (withOther && !mainArea.classList.contains('welcome-mode')) {
            renderAskCard(chips, { multi: !!multi, otherLabel: otherLabel });
            return;
        }

        const projectTypes = ['Bieeệt thự', 'Căn hộ', 'Nhà phố', 'F&B', 'Office', 'Khách sạn'];

        const fillInputFromChip = (chip) => {
            if (guardChatGenerating('chọn gợi ý mới')) {
                return;
            }

            if (chip === 'Gửi mời thầu') {
                handleBiddingChipClick();
                return;
            }

            // #B1: Tăng/Giảm ngân sách -> recalc DETERMINISTIC (nhảy phân khúc kề, giữ nguyên
            // diện tích/khoảng lùi như bảng gốc) thay vì cho LLM parse lại -> 2 bảng không lệch nhau.
            if (chip === 'Tăng ngân sách' || chip === 'Giảm ngân sách') {
                dzAdjustBudgetDeterministic(chip === 'Tăng ngân sách' ? 1 : -1);
                return;
            }

            // Đánh dấu câu tiếp theo đến từ chip
            // sendMessage() sẽ dùng flag này để KHÔNG đổi title chat theo chip
            isSendingFromChip = true;

            if (projectTypes.includes(chip)) {
                inputField.value = `Tôi muốn khái toán ${chip.toLowerCase()}`;
            } else {
                inputField.value = CHIP_TO_MESSAGE[chip] || chip;
            }

            inputField.dispatchEvent(new Event('input'));
            sendMessage(); // bấm chip = hành động/gửi LUÔN (không cần bấm nút gửi)
        };

        // Gửi 1 đáp án (chọn-1 hoặc chuỗi đã gộp của chọn-nhiều): điền ô nhập + gửi luôn.
        const submitAnswer = (text) => {
            if (guardChatGenerating('chọn gợi ý mới')) return;
            const t = (text || '').trim();
            if (!t) return;
            isSendingFromChip = true;
            inputField.value = t;
            inputField.dispatchEvent(new Event('input'));
            sendMessage();
        };

        // Chip "Khác…" — chỉ ở câu hỏi mở do LLM sinh (withOther). Bấm KHÔNG gửi: bỏ chọn (nếu multi)
        // + dọn ô nhập + focus để khách tự gõ đáp án của mình.
        const makeOtherChip = (cls, selected, refreshSubmit) => {
            const btn = document.createElement('button');
            btn.className = cls + ' chip-btn-other';
            btn.textContent = 'Khác…';
            btn.onclick = () => {
                if (guardChatGenerating('chọn gợi ý mới')) return;
                if (selected) {
                    selected.clear();
                    if (btn.parentNode) btn.parentNode.querySelectorAll('.chip-selected').forEach(el => el.classList.remove('chip-selected'));
                    if (refreshSubmit) refreshSubmit();
                }
                inputField.value = '';
                inputField.focus();
                inputField.dispatchEvent(new Event('input'));
            };
            return btn;
        };

        // Dựng chip vào container:
        //  - withOther=false  → chip menu/hành động: điền ô nhập (GIỮ NGUYÊN hành vi cũ).
        //  - withOther&&!multi → CHỌN 1: bấm gửi ngay.
        //  - withOther&&multi  → CHỌN NHIỀU: tick bật/tắt + chip "Khác…" + nút "Gửi" chốt.
        const buildChips = (container, cls) => {
            const selected = new Set();
            let submitBtn = null;
            const refreshSubmit = () => { if (submitBtn) submitBtn.disabled = selected.size === 0; };
            chips.forEach(chip => {
                const btn = document.createElement('button');
                btn.className = cls;
                btn.textContent = chip;
                if (withOther && multi) {
                    btn.onclick = () => {
                        if (guardChatGenerating('chọn gợi ý mới')) return;
                        if (selected.has(chip)) { selected.delete(chip); btn.classList.remove('chip-selected'); }
                        else { selected.add(chip); btn.classList.add('chip-selected'); }
                        refreshSubmit();
                    };
                } else if (withOther) {
                    btn.onclick = () => submitAnswer(chip);
                } else if (sendOnClick) {
                    // chip hành động (vd sau khi list dự án): bấm gửi luôn
                    btn.onclick = () => submitAnswer(CHIP_TO_MESSAGE[chip] || chip);
                } else {
                    btn.onclick = () => fillInputFromChip(chip);
                }
                container.appendChild(btn);
            });
            if (withOther) container.appendChild(makeOtherChip(cls, multi ? selected : null, multi ? refreshSubmit : null));
            if (withOther && multi) {
                submitBtn = document.createElement('button');
                submitBtn.className = cls + ' chip-btn-send';
                submitBtn.textContent = 'Gửi';
                submitBtn.disabled = true;
                submitBtn.onclick = () => { if (selected.size) submitAnswer([...selected].join(', ')); };
                container.appendChild(submitBtn);
            }
        };

        if (mainArea.classList.contains('welcome-mode')) {
            const wrapper = document.createElement('div');
            wrapper.className = 'chips-scroll';

            buildChips(wrapper, 'chip-btn');

            welcomeChips.appendChild(wrapper);
        } else {
            // Chip gợi ý render INLINE trong luồng chat (như Claude), KHÔNG ở thanh dưới input.
            const box = document.getElementById('messages-box');
            if (!box) return;
            const row = document.createElement('div');
            row.className = 'dz-inline-chips-row';
            const label = document.createElement('div');
            label.className = 'dz-inline-chips-label';
            label.textContent = multi ? 'Chọn nhiều đáp án:' : 'Gợi ý';
            const chipsContainer = document.createElement('div');
            chipsContainer.className = 'dz-inline-chips';

            buildChips(chipsContainer, 'chip-btn-chat');

            row.appendChild(label);
            row.appendChild(chipsContainer);
            box.appendChild(row);
            if (!skipScroll) scrollToBottom();
        }
    }

    const urlParams = new URLSearchParams(window.location.search);
    const isFromProject = urlParams.get('auto_context') === '1';

    if (isFromProject) {
        sessionId = 'session_' + Math.random().toString(36).substring(2, 9);
        sessionStorage.setItem('current_chat_session', sessionId);
        localStorage.setItem('dezon_active_session', sessionId);
        isFirstMessage = true;
    }

    const savedMessages = JSON.parse(localStorage.getItem('chat_msgs_' + sessionId) || '[]');

    if (savedMessages.length > 0 && !isFromProject) {
        window.loadOldChat(sessionId);
    } else {
        loadSidebarHistory();
        const viewedProjects = JSON.parse(localStorage.getItem('dezon_viewed_projects') || '[]');

        if (viewedProjects.length > 0 && isFromProject) {
            const latestProject = viewedProjects[0];
            const contextQuestion = `[CONTEXT - KHÔNG HIỂN THỊ CHO USER] 
    User vừa xem dự án: "${latestProject.title}" 
    Phong cách: ${latestProject.style || 'chưa xác định'}
    Danh mục: ${latestProject.cat || 'chưa xác định'}
    Hãy chào hỏi tự nhiên và hỏi xem anh/chị có quan tâm đến phong cách này không, 
    sau đó dẫn dắt sang thu thập thông tin báo giá.`;

            disableWelcomeMode();
            showTyping('typing');

            window.history.replaceState({}, document.title, window.location.pathname);

            fetch(DezonChatData.ajaxUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    action: 'dezon_chat',
                    nonce: DezonChatData.nonce,
                    question: contextQuestion,
                    sessionId: sessionId
                })
            })
            .then(res => {
                if (!res.ok) throw new Error('API Error');
                return res.json();
            })
            .then(data => {
                removeTyping();
                if (data.answer) {
                    appendAndSaveMessage('bot', data.answer);
                    pendingChatTitle = 'Tư vấn: ' + latestProject.title;

                    if (data.suggestedReplies?.length > 0) {
                        renderQuickReplies(data.suggestedReplies, false, data.optionsOpen || data.suggestedRepliesOther, data.optionsMulti, data.suggestedRepliesSend, data.suggestedRepliesOther ? 'Câu hỏi khác' : undefined);
                    }
                }
            })
            .catch(() => {
                removeTyping();
                const fallbackMsg = `Chào anh/chị! Em thấy anh/chị vừa xem qua dự án **${latestProject.title}**. Không biết anh/chị có đang quan tâm đến phong cách này và muốn nhận tư vấn báo giá không ạ?`;
                appendAndSaveMessage('bot', fallbackMsg);
                pendingChatTitle = 'Tư vấn: ' + latestProject.title;
                renderQuickReplies(['Tôi muốn nhận báo giá', 'Tư vấn thêm cho tôi']);
            });

        } else {
            // US4 (008): menu năng lực 4 mục THAY chip loại công trình ở welcome; fallback an toàn.
            if (typeof window.dzRenderCapabilityMenu === 'function') window.dzRenderCapabilityMenu();
            else renderQuickReplies(DEFAULT_CHIPS);
        }
    }

    // ==========================================
    // TỰ ĐỘNG GỬI TIN NHẮN TỪ URL (auto_msg)
    // ==========================================
    const autoMsg = urlParams.get('auto_msg');
    if (autoMsg) {
        // Đợi DOM render xong các trạng thái (500ms)
        setTimeout(() => {
            if (inputField && sendBtn) {
                // Điền text vào input
                inputField.value = autoMsg;
                // Kích hoạt sự kiện input để nút Send sáng lên
                inputField.dispatchEvent(new Event('input'));
                
                // Giả lập click nút Gửi
                sendBtn.click();

                // Xóa param ?auto_msg khỏi thanh URL để nếu user f5 (reload) trang sẽ không bị gửi lại 2 lần
                const cleanUrl = window.location.protocol + "//" + window.location.host + window.location.pathname;
                window.history.replaceState({path: cleanUrl}, '', cleanUrl);
            }
        }, 500);
    }

    // ==========================================
    // 2. RENDER GIAO DIỆN TIN NHẮN
    // ==========================================
    function renderMessageHTML(msgId, role, text, quoteText = null, quoteTargetId = null) {
    disableWelcomeMode();

    // Bỏ từ "phân khúc" trong LỜI BOT → dùng "mức đầu tư" (giữ nguyên tin của khách + thanh trượt).
    if (role !== 'user' && typeof text === 'string') {
        text = text.replace(/Phân khúc/g, 'Mức đầu tư').replace(/phân khúc/g, 'mức đầu tư');
    }

    const msgDiv = document.createElement('div');
    msgDiv.id = msgId;
    msgDiv.className = 'message-row anim-fade-in ' + (role === 'user' ? 'user-row' : 'bot-row');

    if (role === 'user') {
        // Cắt bỏ prefix hệ thống trước khi render
        let cleanText = text.replace(/^\[HỆ THỐNG:[^\]]+\]\n?/i, '');
        
        let quoteHtml = '';
        if (quoteText) {
            const safeQuote = quoteText.replace(/'/g, "&#39;").replace(/"/g, "&quot;");
            const encodedQuote = encodeURIComponent(quoteText);
            quoteHtml = `
                <div class="quote-ref" onclick="scrollToQuote('${quoteTargetId}', decodeURIComponent('${encodedQuote}'))">
                    <i class="fa-solid fa-arrow-turn-up"></i>
                    <span>${safeQuote}</span>
                </div>
            `;
        }
        const safeText = cleanText.replace(/</g, "&lt;").replace(/>/g, "&gt;").trim();
        msgDiv.innerHTML = `
            <div class="msg-user-wrap">
                ${quoteHtml}
                <div class="user-bubble">${safeText}</div>
            </div>
        `;
    } else {
        // Tin nhắn đặc biệt: yêu cầu đăng nhập
        if (text === '__LOGIN_FOR_PDF__') {
            msgDiv.innerHTML = `
                <div class="bot-msg-wrap">
                    <div class="bot-content">
                        <p>Để xuất file PDF, anh/chị cần <strong>đăng nhập</strong> để em xác thực thông tin.</p>
                        <p style="margin-top:10px;">Sau khi đăng nhập xong hệ thống sẽ tự động quay lại và xuất PDF cho anh/chị nhé!</p>
                        <button 
                            onclick="handleLoginForCurrentPendingAction()"
                            style="display:inline-flex;align-items:center;gap:8px;margin-top:14px;
                                    padding:10px 20px;background:#000;color:#fff;
                                    border:none;border-radius:10px;cursor:pointer;
                                    font-size:14px;font-weight:600;">
                            🔐 Đăng nhập để tải PDF
                        </button>
                    </div>
                </div>
            `;
            messagesBox.appendChild(msgDiv);
            return;
        }

        // ── [THÊM MỚI] Tin nhắn đặc biệt: mời thầu ──
        if (text === '__BIDDING_PROMPT__') {
            msgDiv.innerHTML = `
                <div class="bot-msg-wrap">
                    <div class="bot-content">
                        <p>Anh/chị bấm vào nút bên dưới để mở form điền thông tin mời thầu nhé. Em đã điền sẵn các thông tin từ báo giá rồi ạ!</p>
                        <button 
                            class="dz-bidding-btn"
                            style="display:inline-flex;align-items:center;gap:8px;margin-top:14px;
                                padding:10px 20px;background:#000;color:#fff;
                                border:none;border-radius:10px;cursor:pointer;
                                font-size:14px;font-weight:600;">
                             Gửi mời thầu
                        </button>
                    </div>
                </div>
            `;
            messagesBox.appendChild(msgDiv);
            // Gắn event listener sau khi append vào DOM
            msgDiv.querySelector('.dz-bidding-btn').addEventListener('click', () => {
                clearQuoteUI();
                openBiddingPage();
            });
            return;
        }

        // Tin nhắn bot thường
        let cleanText = text.replace(/^[ \t]+</gm, '<');
        marked.setOptions({ breaks: true });
        let htmlContent = (window.DOMPurify ? DOMPurify.sanitize(marked.parse(cleanText)) : marked.parse(cleanText));
        htmlContent = htmlContent.replace(/<table/g, '<div class="table-scroll-wrapper"><table').replace(/<\/table>/g, '</table></div>');
        if (window.DZ_TERMINOLOGY && Array.isArray(window.DZ_TERMINOLOGY)) {
            // Sắp xếp thuật ngữ theo độ dài giảm dần để tránh lỗi thay thế lồng nhau
            const sortedTerms = [...window.DZ_TERMINOLOGY].sort((a, b) => b.title.length - a.title.length);

            sortedTerms.forEach(item => {
                const termTitle = String(item.title || '').trim();
                if (!termTitle) return;

                // Escape ký tự đặc biệt trong term để Regex không bị lỗi
                const termSafe = termTitle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

                // Đếm số từ trong thuật ngữ
                const wordCount = termTitle.split(/\s+/).filter(Boolean).length;

                let regex;

                if (wordCount === 1) {
                    /**
                     * Thuật ngữ 1 từ như: Nền, Sàn, Móng, Cột...
                     * Chỉ match đúng chữ hoa/thường như trong JSON, KHÔNG dùng flag i.
                     * Ví dụ:
                     * - "Nền" => match
                     * - "nền tảng" => không match
                     */
                    regex = new RegExp(`(?![^<]*>)(^|[^\\p{L}\\p{N}_])(${termSafe})(?=$|[^\\p{L}\\p{N}_])`, 'gu');

                    htmlContent = htmlContent.replace(regex, (match, prefix, term) => {
                        return `${prefix}<span class="dz-term" data-term="${termTitle}">${term}</span>`;
                    });

                    return;
                }

                /**
                 * Thuật ngữ từ 2 chữ trở lên:
                 * Vẫn match không phân biệt hoa/thường.
                 * Ví dụ:
                 * - Tư vấn tài chính dự án
                 * - Hoàn thiện cơ bản
                 * - Nội thất liền tường
                 */
                regex = new RegExp(`(?![^<]*>)(${termSafe})`, 'gi');

                htmlContent = htmlContent.replace(regex, `<span class="dz-term" data-term="${termTitle}">$1</span>`);
            });
        }

        msgDiv.innerHTML = `
            <div class="bot-msg-wrap">
                <div class="bot-content bot-bubble">
                    ${htmlContent}
                </div>
            </div>
        `;
    }

    messagesBox.appendChild(msgDiv);

    if (role !== 'user') {
        const links = msgDiv.querySelectorAll('.bot-content a');
        links.forEach(link => {
            link.setAttribute('target', '_blank');
            link.setAttribute('rel', 'noopener noreferrer');
        });

        msgDiv.querySelectorAll('.dz-export-btn, .dz-bidding-btn').forEach(btn => {
            btn.dataset.messageId = msgId;
        });
    }
}

function replaceBotMessageContent(msgId, text, metadata = null, skipScroll = false) {
    if (!msgId) return false;

    const msgEl = document.getElementById(msgId);
    if (!msgEl) return false;

    const cleanText = String(text || '').replace(/^[ \t]+</gm, '<');

    marked.setOptions({ breaks: true });

    let htmlContent = (window.DOMPurify ? DOMPurify.sanitize(marked.parse(cleanText)) : marked.parse(cleanText));
    htmlContent = htmlContent
        .replace(/<table/g, '<div class="table-scroll-wrapper"><table')
        .replace(/<\/table>/g, '</table></div>');

    msgEl.innerHTML = `
        <div class="bot-msg-wrap">
            <div class="bot-content bot-bubble">
                ${htmlContent}
            </div>
        </div>
    `;

    // Gắn lại target blank cho link
    msgEl.querySelectorAll('.bot-content a').forEach(link => {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
    });

    // Gắn lại messageId cho nút PDF / Excel / Gửi mời thầu
    msgEl.querySelectorAll('.dz-export-btn, .dz-bidding-btn').forEach(btn => {
        btn.dataset.messageId = msgId;
    });

    // Update currentMessages để PDF/Excel/Bidding lấy metadata mới nhất
    const index = currentMessages.findIndex(m =>
        m.id === msgId ||
        m.messageId === msgId
    );

    if (index !== -1) {
        currentMessages[index] = {
            ...currentMessages[index],
            text,
            content: text,
            metadata: metadata || currentMessages[index].metadata || null,
        };
    } else {
        currentMessages.push({
            id: msgId,
            role: 'bot',
            text,
            metadata: metadata || null,
        });
    }

    localStorage.setItem('chat_msgs_' + sessionId, JSON.stringify(currentMessages));

    if (metadata) {
        renderSegmentSliderForMessage(msgEl, metadata);
    }

    return true;
}

    function appendAndSaveMessage(
        role,
        text,
        quoteText = null,
        quoteTargetId = null,
        metadata = null,
        skipScroll = false
    ) {
        const msgId = 'msg-' + Date.now() + '-' + Math.floor(Math.random() * 1000);

        renderMessageHTML(msgId, role, text, quoteText, quoteTargetId);

        if (role !== 'user') {
            const msgEl = document.getElementById(msgId);
            const msgText = text || '';

            const hasQuoteTable =
                /TỔNG\s+CHI\s+PHÍ\s+DỰ\s+KIẾN|Tổng khái toán|CHI PHÍ DỰ KIẾN|dz-export-btn|dz-bidding-btn/i.test(msgText);

            const effectiveMetadata = metadata || {};

            if (hasQuoteTable || effectiveMetadata.biddingData || effectiveMetadata.quotationData) {
                renderSegmentSliderForMessage(msgEl, effectiveMetadata);
            }
        }

        if (!skipScroll) scrollToBottom();

        const msg = {
            id: msgId,
            role: role,
            text: text,
            quoteText: quoteText,
            quoteTargetId: quoteTargetId,
        };

        if (metadata) {
            msg.metadata = metadata;
        }

        currentMessages.push(msg);
        localStorage.setItem('chat_msgs_' + sessionId, JSON.stringify(currentMessages));
    }

    function saveChatTitle(firstQuestion, force) {
        const cleanTitle = String(firstQuestion || '').trim();

        if (!cleanTitle) return;

        // Nếu title đã có rồi hoặc user đã đổi tên thủ công thì không auto đổi nữa
        if (sessionHasTitle || isManualRenamedSession) {
            return;
        }

        // Nếu câu này đến từ chip thì không lấy làm title
        // (#4: quiz khởi từ chip vẫn phải lưu title -> truyền force=true để phiên quiz
        //  xuất hiện trong Recent chats như phiên nhập trực tiếp.)
        if (isSendingFromChip && !force) {
            return;
        }

        // Chặn một số chip/action phổ biến không được thành title
        const blockedAutoTitles = [
            'Gửi mời thầu',
            'Xuất file PDF',
            'Xuất file Excel',
            'Tăng ngân sách',
            'Giảm ngân sách',
            'Xem chi tiết',
            'Xem chi tiết Phần thô',
            'Xem chi tiết Hoàn thiện cơ bản',
            'Xem chi tiết Nội thất liền tường',
            'Xem thêm báo giá tương tự',
        ];

        if (blockedAutoTitles.includes(cleanTitle)) {
            return;
        }

        const shortTitle = (function dzSmartTitle(t){
            t = String(t || '').trim();
            t = t.replace(/^((dạ|xin chào|chào|hi|hello|alo)[\s,!.]*)/i, '');
            t = t.replace(/^((anh|em|chị|tôi|mình)\s+(muốn|cần|đang|xin)\s+)/i, '');
            t = t.replace(/^(cho (mình|em|anh|tôi)\s+(xin|hỏi)\s+)/i, '');
            t = t.replace(/[\s,]*(giúp (anh|em|mình|chị)|với ạ|với|ạ|nhé|nha|nhá|vậy ạ|được không|dc ko|ko)\s*[?.!]*\s*$/i, '');
            t = t.replace(/[?.!,\s]+$/, '').trim();
            if (!t) t = String(cleanTitle || '').trim();
            var w = t.split(/\s+/);
            if (w.length > 8) t = w.slice(0, 8).join(' ');
            if (t.length > 42) { var c = t.slice(0, 42), sp = c.lastIndexOf(' '); t = (sp > 20 ? c.slice(0, sp) : c); }
            t = t.charAt(0).toUpperCase() + t.slice(1);
            return t || 'Cuộc trò chuyện';
        })(cleanTitle);

        const savedChats = JSON.parse(localStorage.getItem('dezon_saved_chats') || '[]');
        const existingIndex = savedChats.findIndex(c => c.id === sessionId);

        if (existingIndex === -1) {
            savedChats.push({
                id: sessionId,
                title: shortTitle,
                date: new Date().toISOString()
            });
        } else {
            // Chỉ update nếu session này chưa có title
            savedChats[existingIndex].title = shortTitle;
        }

        localStorage.setItem('dezon_saved_chats', JSON.stringify(savedChats));

        sessionHasTitle = true;
        pendingChatTitle = shortTitle;

        if (DezonChatData.isLoggedIn && DezonChatData.userInfo?.email) {
            fetch(DezonChatData.ajaxUrl + '?action=dezon_history', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    action: 'dezon_history',
                    nonce: DezonChatData.nonce,
                    method: 'POST',
                    path: 'save',
                    body: {
                        sessionId: sessionId,
                        userId: DezonChatData.userInfo.email,
                        title: shortTitle
                    }
                })
            }).then(() => loadSidebarHistory());
        } else {
            loadSidebarHistory();
        }
    }

    // ==========================================
    // 3. UI LOADING & SCROLL
    // ==========================================
    let botIsAskingForFinalInfo = false;

    function showTyping(loadingState = 'typing') {
        const typingDiv = document.createElement('div');
        typingDiv.id = 'typing-indicator';
        typingDiv.className = 'message-row bot-row anim-fade-in';

        let loadingContent = '';
        
        if (loadingState === 'exporting_pdf') {
            loadingContent = `
                <div class="dz-loading-card dz-loading-export">
                    <div class="dz-loading-icon">
                        <i class="fa-regular fa-file-pdf"></i>
                    </div>
                    <div class="dz-loading-text">
                        <div class="dz-loading-title">
                            Đang xuất file PDF
                            <span class="dz-loading-dots"><span></span><span></span><span></span></span>
                        </div>
                        <div class="dz-loading-subtitle">
                            Hệ thống đang chuẩn bị file báo giá cho anh/chị.
                        </div>
                    </div>
                </div>
            `;
        } else if (loadingState === 'exporting_excel') {
            loadingContent = `
                <div class="dz-loading-card dz-loading-export">
                    <div class="dz-loading-icon">
                        <i class="fa-regular fa-file-excel"></i>
                    </div>
                    <div class="dz-loading-text">
                        <div class="dz-loading-title">
                            Đang xuất file Excel
                            <span class="dz-loading-dots"><span></span><span></span><span></span></span>
                        </div>
                        <div class="dz-loading-subtitle">
                            Hệ thống đang tạo bảng dữ liệu báo giá.
                        </div>
                    </div>
                </div>
            `;
        } else if (loadingState === 'calculating') {
            loadingContent = `
                <div class="dz-loading-card dz-loading-calculating">
                    <div class="dz-loading-icon">
                        <i class="fa-solid fa-calculator"></i>
                    </div>
                    <div class="dz-loading-text">
                        <div class="dz-loading-title">
                            Đang tính toán báo giá
                            <span class="dz-loading-dots"><span></span><span></span><span></span></span>
                        </div>
                        <div class="dz-loading-subtitle">
                            Dezon AI đang phân tích diện tích, quy mô và hạng mục chi phí.
                        </div>
                    </div>
                </div>
            `;
        } else {
            loadingContent = `
                <div class="dz-loading-card dz-loading-thinking">
                    <div class="dz-loading-icon">
                        <i class="fa-solid fa-wand-magic-sparkles"></i>
                    </div>
                    <div class="dz-loading-text">
                        <div class="dz-loading-title">
                            Dezon AI đang suy nghĩ
                            <span class="dz-loading-dots"><span></span><span></span><span></span></span>
                        </div>
                        <div class="dz-loading-subtitle">
                            Vui lòng chờ trong giây lát…
                        </div>
                    </div>
                </div>
            `;
        }

        typingDiv.innerHTML = `
            <div class="bot-msg-wrap">
                <div class="bot-content" style="display:flex;align-items:center;padding-top:8px;">
                    ${loadingContent}
                </div>
            </div>
        `;
        // Bộ đếm giây trên subtitle — cho user thấy AI đang xử lý (đỡ cảm giác đứng hình khi lâu).
        var _dzSub = typingDiv.querySelector('.dz-loading-subtitle');
        if (_dzSub) {
            var _dzSecSpan = document.createElement('span');
            _dzSecSpan.className = 'dz-loading-secs';
            _dzSecSpan.style.cssText = 'margin-left:5px;font-variant-numeric:tabular-nums;color:#6b7280;font-weight:600;white-space:nowrap;';
            _dzSub.appendChild(_dzSecSpan);
            if (window._dzTypingTimer) { clearInterval(window._dzTypingTimer); }
            var _dzSecs = 0;
            window._dzTypingTimer = setInterval(function () {
                _dzSecs++;
                _dzSecSpan.textContent = ' · ' + _dzSecs + 's';
            }, 1000);
        }

        messagesBox.appendChild(typingDiv);
        scrollToBottom();
    }

    function removeTyping() {
        if (window._dzTypingTimer) { clearInterval(window._dzTypingTimer); window._dzTypingTimer = null; }
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) typingIndicator.remove();
    }

    function scrollToBottom() {
        chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: 'smooth' });
    }

    window.scrollToQuote = function(targetId, quoteText = '') {
        const targetEl = document.getElementById(targetId);
        if (!targetEl) return;

        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });

        const bubble = targetEl.querySelector('.bot-bubble, .user-bubble');
        if (!bubble || !quoteText) return;

        const originalHTML = bubble.innerHTML;
        const escapeRegExp = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const safeQuoteText = escapeRegExp(quoteText);
        const regex = new RegExp(`(${safeQuoteText})`, 'g');

        if (regex.test(originalHTML)) {
            bubble.innerHTML = originalHTML.replace(regex, `<mark style="background-color: #e5e7eb; color: inherit; border-radius: 4px; padding: 0 2px; transition: background-color 0.4s ease;">$1</mark>`);
        } else {
            const originalBg = bubble.style.backgroundColor;
            bubble.style.transition = 'background-color 0.3s ease';
            bubble.style.backgroundColor = '#f9fafb';
            setTimeout(() => bubble.style.backgroundColor = originalBg || '', 800);
            return;
        }

        setTimeout(() => {
            const marks = bubble.querySelectorAll('mark');
            marks.forEach(m => m.style.backgroundColor = 'transparent');
            setTimeout(() => { bubble.innerHTML = originalHTML; }, 400);
        }, 1500);
    };

    // ==========================================
    // 4. LOGIC TRÍCH DẪN (QUOTE)
    // ==========================================
    const tooltip = document.getElementById('selection-tooltip');
    const quoteContainer = document.getElementById('quote-preview-container');
    const quoteTextEl = document.getElementById('quote-preview-text');
    const closeQuoteBtn = document.getElementById('close-quote-btn');

    function handleSelectionDisplay(e) {
        const delay = e.type === 'touchend' ? 100 : 10;

        setTimeout(() => {
            if (e.target.closest('#selection-tooltip')) return;

            const selection = window.getSelection();
            const text = selection.toString().trim();
            const isInsideChat = e.target.closest('#messages-box');

            if (text.length > 0 && isInsideChat) {
                const range = selection.getRangeAt(0);
                const rect = range.getBoundingClientRect();

                const msgRow = selection.anchorNode.parentElement.closest('.message-row');
                if (msgRow) {
                    tooltip.dataset.targetId = msgRow.id;
                }

                tooltip.style.display = 'flex';
                tooltip.classList.add('scale-100');

                let topPos = rect.top - tooltip.offsetHeight - 15;
                let leftPos = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2);

                if (leftPos < 10) leftPos = 10;
                if (leftPos + tooltip.offsetWidth > window.innerWidth - 10) {
                    leftPos = window.innerWidth - tooltip.offsetWidth - 10;
                }
                if (topPos < 50) topPos = rect.bottom + 10;

                tooltip.style.top = topPos + 'px';
                tooltip.style.left = leftPos + 'px';
                tooltip.dataset.text = text;
            }
        }, delay);
    }

    document.addEventListener('mouseup', handleSelectionDisplay);
    document.addEventListener('touchend', handleSelectionDisplay);

    document.addEventListener('mousedown', function (e) {
        if (!e.target.closest('#selection-tooltip')) hideTooltip();
    });

    document.addEventListener('selectionchange', () => {
        if (!window.getSelection().toString().trim()) {
            hideTooltip();
        }
    });

    function hideTooltip() {
        if (tooltip) {
            tooltip.style.display = 'none';
            tooltip.classList.remove('scale-100');
        }
    }

    if (tooltip) {
        const handleTooltipAction = function (e) {
            e.preventDefault();
            e.stopPropagation();

            activeQuoteText = tooltip.dataset.text;
            activeQuoteTargetId = tooltip.dataset.targetId;

            quoteTextEl.textContent = `"${activeQuoteText}"`;
            quoteContainer.style.display = 'block';

            inputField.focus();
            hideTooltip();
            window.getSelection().removeAllRanges();

            renderQuickReplies(QUOTE_DETAIL_CHIPS);
        };

        tooltip.addEventListener('mousedown', handleTooltipAction);
        tooltip.addEventListener('touchstart', handleTooltipAction, { passive: false });
    }

    function clearQuoteUI(restoreChips = true) {
        activeQuoteText = '';
        activeQuoteTargetId = '';
        
        const qContainer = document.getElementById('quote-preview-container');
        if (qContainer) qContainer.style.display = 'none';
        
        const qTextEl = document.getElementById('quote-preview-text');
        if (qTextEl) qTextEl.textContent = '';

        const welcomeChips = document.getElementById('welcome-chips');
        if (welcomeChips) {
            welcomeChips.innerHTML = '';
        }

        if (restoreChips && lastSuggestedChips.length > 0) {
            renderQuickReplies(lastSuggestedChips);
        }
    }

    if (closeQuoteBtn) {
        closeQuoteBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            clearQuoteUI();
        });
    }

    // ==========================================
    // 5. GỬI TIN NHẮN
    // ==========================================
    async function sendMessage() {
        if (guardChatGenerating('gửi câu hỏi mới')) {
            return;
        }

        const typedText = inputField.value.trim();
        if (!typedText) return;

        const requestId = 'req_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8);
        activeChatRequestId = requestId;
        setChatGeneratingState(true, 'Đang tạo câu trả lời…');

    const lowerText = typedText.toLowerCase();
    
    // ── Phát hiện loại yêu cầu ──

    // ── [008 · TƯ VẤN MẪU THIẾT KẾ] Trigger luồng thiết kế — ƯU TIÊN trước wizard khái toán ──
    // Câu "tìm ý tưởng / xem mẫu / gợi ý phong cách" -> mở card advisor, KHÔNG bung picker khái toán.
    const _designIntent = window.dzDetectDesignIdeaIntent && window.dzDetectDesignIdeaIntent(lowerText);
    if (!window.__dzQcBypass && _designIntent && typeof window.dzStartDesignAdvisor === 'function') {
        inputField.value = '';
        inputField.style.height = 'auto';
        sendBtn.disabled = true;
        const _wc = document.getElementById('welcome-chips'); if (_wc) _wc.innerHTML = '';
        appendAndSaveMessage('user', typedText, activeQuoteText, activeQuoteTargetId);
        if (isFirstMessage && !sessionHasTitle) { saveChatTitle(typedText, true); isFirstMessage = false; pendingChatTitle = null; }
        setChatGeneratingState(false);
        window.__dzDesignPrefillText = typedText; // giữ câu gốc (câu lai) để bắc cầu khái toán sau
        window.dzStartDesignAdvisor(typedText);
        return;
    }

    // ── [QUESTION CARD] Trigger wizard khái toán ──
    // Bắt cả câu tự nhập ("tôi muốn xây nhà", "khái toán nhà phố", "cần báo giá"…),
    // KHÔNG chỉ khi bấm chip. Nếu chưa rõ loại CT -> hiện card chọn loại.
    // Loại trừ các câu drill-down trên báo giá đã có (chi tiết, phần thô, xuất PDF…).
    const _qcIntent = window.dzDetectBuildIntent && window.dzDetectBuildIntent(lowerText);
    const _qcExclude = /chi ti[eế]t|b[oó]c t[aá]ch|ph[aầ]n th[oô]|ho[aà]n thi[eệ]n|n[oộ]i th[aấ]t|xu[aấ]t|pdf|excel|th[aầ]u/i.test(lowerText);
    // MUA SẢN PHẨM / báo giá vật tư cụ thể -> KHÔNG mở quiz khái toán (để AI trả báo giá SP - US1).
    const _qcProduct = /(mua|b[aá]o gi[aá]|bao gia|gi[aá]|[đd][ơo]n gi[aá]).{0,30}([đd][eè]n|chi[eế]u s[aá]ng|b[oồ]n|ch[aậ]u|lavabo|sen|v[oò]i|g[aạ]ch|[đd][aá]|s[ơo]n|c[uử]a|k[ií]nh|t[uủ]|thi[eế]t b[ị]|n[oộ]i th[aấ]t|v[aậ]t t[uư]|v[aậ]t li[eệ]u|sofa|b[aà]n|gh[eế]|thi[eế]t b[ị] v[eệ] sinh)/i.test(lowerText) && !/(kh[aá]i to[aá]n|x[aâ]y nh[aà]|x[aâ]y d[uự]ng|thi c[oô]ng|di[eệ]n t[ií]ch|x[aâ]y m[ơo]i)/i.test(lowerText);
    if (!window.__dzQcBypass && typeof window.dzStartQuestionCard === 'function' && _qcIntent && !_qcExclude && !_qcProduct) {
        inputField.value = '';
        inputField.style.height = 'auto';
        sendBtn.disabled = true;
        const _wc = document.getElementById('welcome-chips'); if (_wc) _wc.innerHTML = '';
        appendAndSaveMessage('user', typedText, activeQuoteText, activeQuoteTargetId);
        if (isFirstMessage && !sessionHasTitle) { saveChatTitle(typedText, true); isFirstMessage = false; pendingChatTitle = null; }
        setChatGeneratingState(false);
        window.__dzQcPrefillText = typedText; // #P: cho quiz tự điền các thông tin khách đã nêu
        const _t = window.dzDetectProjectType(lowerText);
        if (_t) window.dzStartQuestionCard(_t);
        else if (typeof window.dzStartQuestionCardPicker === 'function') window.dzStartQuestionCardPicker();
        else window.dzStartQuestionCard('nha-pho');
        return;
    }
    const isPDFRequest = lowerText.includes('pdf') || lowerText.includes('xuất file') || lowerText.includes('xuất báo giá') || /^(xuất|pdf|tải)(\s+luôn|\s+nha|\s+nhé|\s+đi)?$/i.test(typedText.trim());
    const isExcelRequest = lowerText.includes('excel') || lowerText.includes('xuất excel') || lowerText.includes('file excel') || lowerText.includes('tải excel') || lowerText.includes('xlsx');
    
    const isDetailRequest =
        lowerText.includes('bóc tách') || lowerText.includes('boc tach') ||
        lowerText.includes('chi tiết hơn') || lowerText.includes('chi tiet hon') ||
        lowerText.includes('xem chi tiết') || lowerText.includes('xem chi tiet') ||
        lowerText.includes('khái toán chi tiết') || lowerText.includes('khai toan chi tiet') ||
        lowerText.includes('phần thô') || lowerText.includes('phan tho') || lowerText.includes('phần tho') ||
        lowerText.includes('hoàn thiện cơ bản') || lowerText.includes('hoan thien co ban') ||
        lowerText.includes('nội thất liền tường') || lowerText.includes('noi that lien tuong') ||
        lowerText.includes('đồ rời') || lowerText.includes('do roi') ||
        lowerText.includes('nội thất') || lowerText.includes('noi that') ||
        lowerText.includes('phần hoàn thiện') || lowerText.includes('phan hoan thien');

    // ── [MỚI] Phát hiện yêu cầu Gửi mời thầu ──
    const isBiddingRequest =
        lowerText.includes('gửi mời thầu') || lowerText.includes('goi y moi thau') ||
        lowerText.includes('mời thầu') || lowerText.includes('moi thau') ||
        lowerText === 'gửi mời thầu cho hạng mục này';

    // ── [MỚI] Xử lý Gửi mời thầu ngay, không cần gọi API ──
    if (isBiddingRequest) {
        inputField.value = '';
        inputField.style.height = 'auto';
        sendBtn.disabled = true;
        const welcomeChipsEl = document.getElementById('welcome-chips');
        if (welcomeChipsEl) welcomeChipsEl.innerHTML = '';

        const qText = activeQuoteText;
        const qTargetId = activeQuoteTargetId;
        clearQuoteUI(false);

        appendAndSaveMessage('user', typedText, qText, qTargetId);

        if (isFirstMessage && !sessionHasTitle) {
            saveChatTitle(typedText);
            isFirstMessage = false;
            pendingChatTitle = null;
        }

        // Inject bot message hướng dẫn + nút mở popup
        const msgId = 'msg-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
        const msgDiv = document.createElement('div');
        msgDiv.id = msgId;
        msgDiv.className = 'message-row bot-row anim-fade-in';
        msgDiv.innerHTML = `
            <div class="bot-msg-wrap">
                <div class="bot-content">
                    <p>Anh/chị bấm vào nút bên dưới để mở form điền thông tin mời thầu nhé. Em đã điền sẵn các thông tin từ báo giá rồi ạ!</p>
                    <button 
                        class="dz-bidding-btn"
                        style="display:inline-flex;align-items:center;gap:8px;margin-top:14px;
                               padding:10px 20px;background:#000;color:#fff;
                               border:none;border-radius:10px;cursor:pointer;
                               font-size:14px;font-weight:600;">
                         Gửi mời thầu
                    </button>
                </div>
            </div>
        `;
        messagesBox.appendChild(msgDiv);
        msgDiv.querySelector('.dz-bidding-btn').addEventListener('click', () => {
            clearQuoteUI();
            openBiddingPage();
        });

        currentMessages.push({ id: msgId, role: 'bot', text: '__BIDDING_PROMPT__', quoteText: null, quoteTargetId: null });
        localStorage.setItem('chat_msgs_' + sessionId, JSON.stringify(currentMessages));

        scrollToBottom();
        checkInputState();
        inputField.focus();
        return;
    }

    const requiresLogin = isPDFRequest || isExcelRequest ;

    if (requiresLogin) {
        if (!DezonChatData.isLoggedIn) {

            inputField.value = '';
            inputField.style.height = 'auto';
            sendBtn.disabled = true;
            const welcomeChips = document.getElementById('welcome-chips');
            if (welcomeChips) welcomeChips.innerHTML = '';

            const qText = activeQuoteText;
            const qTargetId = activeQuoteTargetId;
            
            clearQuoteUI(false); 

            appendAndSaveMessage('user', typedText, qText, qTargetId);

            let featureName = 'sử dụng tính năng này';
            if (isPDFRequest || isExcelRequest) featureName = 'xuất file báo giá';
            else if (isDetailRequest) featureName = 'xem bóc tách chi tiết';

            const msgId = 'msg-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
            const msgDiv = document.createElement('div');
            msgDiv.id = msgId;
            msgDiv.className = 'message-row bot-row anim-fade-in';
            msgDiv.innerHTML = `
                <div class="bot-msg-wrap">
                    <div class="bot-content">
                        <p>Để <strong>${featureName}</strong>, anh/chị cần <strong>đăng nhập</strong> để em xác thực thông tin nhé.</p>
                        <p style="margin-top:10px;">Sau khi đăng nhập xong hệ thống sẽ tự động quay lại và thực hiện yêu cầu cho anh/chị luôn ạ!</p>
                        <button 
                            onclick="handleLoginForCurrentPendingAction()" 
                            style="display:inline-flex;align-items:center;gap:8px;margin-top:14px;
                                    padding:10px 20px;background:#000;color:#fff;
                                    border:none;border-radius:10px;cursor:pointer;
                                    font-size:14px;font-weight:600;">
                            🔐 Đăng nhập ngay
                        </button>
                    </div>
                </div>
            `;
            messagesBox.appendChild(msgDiv);
            scrollToBottom();

            currentMessages.push({
                id: msgId,
                role: 'bot',
                text: '__LOGIN_FOR_PDF__',
                quoteText: null,
                quoteTargetId: null
            });
            localStorage.setItem('chat_msgs_' + sessionId, JSON.stringify(currentMessages));

            setChatGeneratingState(false);

            if (isFirstMessage && !sessionHasTitle && !isManualRenamedSession) {
                saveChatTitle(typedText);
                isFirstMessage = false;
                sessionHasTitle = true;
            }
            return;
        }
    }

    let apiQuestion = typedText;
    if (activeQuoteText) {
        apiQuestion = `> "${activeQuoteText}"\n\n${typedText}`;
    }
    if (DezonChatData.isLoggedIn && DezonChatData.userInfo?.name && currentMessages.length === 0) {
        apiQuestion = `[HỆ THỐNG: Khách hàng đang chat tên là "${DezonChatData.userInfo.name}". Hãy chào bằng tên.]\n${apiQuestion}`;
    }

    inputField.value = '';
    inputField.style.height = 'auto';
    sendBtn.disabled = true;
    const welcomeChips = document.getElementById('welcome-chips');
    if (welcomeChips) welcomeChips.innerHTML = '';
    const qText = activeQuoteText;
    const qTargetId = activeQuoteTargetId;

    clearQuoteUI(false);
    appendAndSaveMessage('user', typedText, qText, qTargetId);

    const isParameterChange = lowerText.includes('đổi') || 
                            lowerText.includes('tính lại') ||
                            lowerText.includes('thì sao') ||
                            lowerText.includes('ngân sách') ||
                            lowerText.includes('nâng cấp') ||
                            lowerText.includes('cao cấp') ||
                            lowerText.includes('tiết kiệm') ||
                            lowerText.includes('cơ bản') ||
                            lowerText.includes('phong cách') ||
                            lowerText.includes('hầm') ||
                            lowerText.includes('mái');
    const containsDimensions = /\d+\s*[xX*]\s*\d+/.test(lowerText); 
    const containsFloors = /tầng|lầu|trệt/i.test(lowerText);

    let loadingState = 'typing';
    if (isExcelRequest) {
        loadingState = 'exporting_excel';
    } else if (isPDFRequest) {
        loadingState = 'exporting_pdf';
    } else if (isParameterChange || containsDimensions || containsFloors) {
        loadingState = 'calculating';
    }

    showTyping(loadingState);

    if (isFirstMessage && !sessionHasTitle) {
        const titleToSave = pendingChatTitle ? pendingChatTitle : (typedText || 'Trích dẫn nội dung');
        saveChatTitle(titleToSave);
        isFirstMessage = false;
        pendingChatTitle = null;
    }

    try {
        const requestBody = {
            question: apiQuestion,
            sessionId: sessionId,
        };

        if (DezonChatData.isLoggedIn && DezonChatData.userInfo) {
            requestBody.userInfo = DezonChatData.userInfo;
            requestBody.fullHistoryForSync = currentMessages;
        } else {
            requestBody.fullHistoryForSync = JSON.parse(
                localStorage.getItem('chat_msgs_' + sessionId) || '[]'
            );
        }

    const response = await fetch(DezonChatData.ajaxUrl + '?action=dezon_chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            action: 'dezon_chat',
            nonce: DezonChatData.nonce,
            ...requestBody
        })
    });

    let data = null;

    try {
        data = await response.json();
    } catch (jsonError) {
        console.error('[CHAT AJAX JSON ERROR]', jsonError);

        removeTyping();

        appendAndSaveMessage(
            'bot',
            'Server trả về dữ liệu không hợp lệ. Vui lòng thử lại sau.'
        );

        return;
    }

    removeTyping();


    /**
     * CASE 1:
     * WordPress/Node trả HTTP status lỗi thật:
     * 429 / 409 / 502 / 504 / 500...
     */
    if (!response.ok) {
        const errorData = data?.data || data || {};

        const errorMessage =
            errorData.message ||
            errorData.error ||
            data?.message ||
            'Hệ thống đang gặp lỗi xử lý. Vui lòng thử lại sau.';

        if (response.status === 429) {
            console.warn('[CHAT RATE LIMITED]', {
                status: response.status,
                code: errorData.code,
                authStatus: errorData.authStatus,
                limit: errorData.limit,
                retryAfter: errorData.retryAfter,
            });

            appendAndSaveMessage('bot', errorMessage);
            return;
        }

        if (response.status === 409) {
            appendAndSaveMessage(
                'bot',
                errorMessage || 'Dezon AI đang xử lý câu hỏi trước đó. Vui lòng chờ phản hồi hoàn tất.'
            );
            return;
        }

        if (response.status === 504) {
            appendAndSaveMessage(
                'bot',
                errorMessage || 'Câu trả lời mất nhiều thời gian hơn dự kiến. Vui lòng thử lại.'
            );
            return;
        }

        if (response.status === 502) {
            appendAndSaveMessage(
                'bot',
                errorMessage || 'Hệ thống Dezon AI đang gặp lỗi xử lý. Vui lòng thử lại sau.'
            );
            return;
        }

        appendAndSaveMessage('bot', errorMessage);
        return;
    }

    /**
     * CASE 2:
     * WordPress admin-ajax vẫn trả HTTP 200
     * nhưng body là:
     * {
     *   success: false,
     *   data: {
     *     code: "RATE_LIMITED",
     *     status: 429,
     *     message: "..."
     *   }
     * }
     */
    if (data && data.success === false) {
        const errorData = data.data || {};
        const status = Number(errorData.status || errorData.statusCode || response.status || 500);

        const errorMessage =
            errorData.message ||
            errorData.error ||
            'Hệ thống đang gặp lỗi xử lý. Vui lòng thử lại sau.';

        if (status === 429 || errorData.code === 'RATE_LIMITED') {
            console.warn('[CHAT RATE LIMITED - WP AJAX]', {
                status,
                code: errorData.code,
                authStatus: errorData.authStatus,
                limit: errorData.limit,
                retryAfter: errorData.retryAfter,
            });

            appendAndSaveMessage('bot', errorMessage);
            return;
        }

        if (status === 409 || errorData.code === 'CHAT_ALREADY_PROCESSING') {
            appendAndSaveMessage(
                'bot',
                errorMessage || 'AI đang xử lý câu hỏi trước đó. Vui lòng chờ phản hồi hoàn tất.'
            );
            return;
        }

        if (status === 504 || errorData.code === 'AI_TIMEOUT') {
            appendAndSaveMessage(
                'bot',
                errorMessage || 'Câu trả lời mất nhiều thời gian hơn dự kiến. Vui lòng thử lại.'
            );
            return;
        }

        if (status === 502 || errorData.code === 'AI_PROVIDER_ERROR') {
            appendAndSaveMessage(
                'bot',
                errorMessage || 'Hệ thống Dezon AI đang gặp lỗi xử lý. Vui lòng thử lại sau.'
            );
            return;
        }

        appendAndSaveMessage('bot', errorMessage);
        return;
    }

    /**
     * CASE 3:
     * Response OK, xử lý chat bình thường
     */

    if (data.biddingData) {
        lastBiddingData = data.biddingData;

        localStorage.setItem(
            'dezon_last_bidding_data_' + sessionId,
            JSON.stringify(data.biddingData)
        );
    }

    const quotationData =
        data.aiData ||
        data.quotationData ||
        data.pdfData ||
        data.biddingData ||
        null;

    if (quotationData) {
        lastQuotationData = quotationData;

        localStorage.setItem(
            'dezon_last_pdf_data_' + sessionId,
            JSON.stringify(quotationData)
        );
    }

    // #N: nếu quiz báo có lệch ngân sách↔mức đầu tư -> chèn 1 dòng nói khéo lên ĐẦU phản hồi báo giá.
    if (window.__dzQcNote && data.answer) {
        data.answer = '<p class="dz-qc-note" style="margin:0 0 12px;padding:11px 13px;background:#f4f4f4;border-left:3px solid #171717;border-radius:9px;font-size:14px;line-height:1.55">' + window.__dzQcNote + '</p>' + data.answer;
    }
    window.__dzQcNote = null;

    appendAndSaveMessage('bot', data.answer, null, null, {
        quotationData,
        pdfData: data.pdfData || null,
        biddingData: data.biddingData || null,
    });

    // Card ảnh dự án mẫu (khi backend gửi sourceCards) — render trước chip gợi ý.
    if (Array.isArray(data.sourceCards) && data.sourceCards.length > 0) {
        renderSourceCards(data.sourceCards);
    }

    if (data.suggestedReplies?.length > 0) {
        renderQuickReplies(data.suggestedReplies, false, data.optionsOpen || data.suggestedRepliesOther, data.optionsMulti, data.suggestedRepliesSend, data.suggestedRepliesOther ? 'Câu hỏi khác' : undefined);
    }

    if (DezonChatData.isLoggedIn) {
        loadSidebarHistory();
    }
    } catch (error) {
        removeTyping();
        appendAndSaveMessage('bot', 'Mất kết nối. Vui lòng thử lại.');
    } finally {
        isSendingFromChip = false;
        if (activeChatRequestId === requestId) {
            activeChatRequestId = null;
            setChatGeneratingState(false);
            checkInputState();
            inputField.focus();
        }
    }
}

function dzGetTemplateGroupFromProjectInfo(projectInfo = {}) {
    const code = String(
        projectInfo.segmentCode ||
        projectInfo.segment_code ||
        projectInfo.budgetLevel ||
        projectInfo.budget_level ||
        projectInfo?.meta?.segmentCode ||
        projectInfo?.meta?.budgetLevel ||
        projectInfo?.customerData?.segmentCode ||
        projectInfo?.customerData?.budgetLevel ||
        ''
    ).toUpperCase();

    if (['A', 'A1', 'A2'].includes(code)) return 'A';
    if (['B', 'B1', 'B2'].includes(code)) return 'B';
    return 'C';
}

function dzGetTemplateExportFileName(projectInfo = {}, ext = 'pdf') {
    const group = dzGetTemplateGroupFromProjectInfo(projectInfo);
    return `BG MẪU DEZON [${group}].${ext}`;
}

function openBiddingPage(inputBiddingData = null) {
    const biddingData = normalizeBiddingDataForForm(inputBiddingData || lastBiddingData);

    const $popup = jQuery('.popup_bidding.chatbot-bidding-trigger');
    if (!$popup.length) return;

    const $form = $popup.find('.wrap-form-content');

    if (!DezonChatData.isLoggedIn) {
        $form.find('[name="customer_name"]').val('');
        $form.find('[name="email"]').val('');
        $form.find('[name="phone"]').val('');
    }

    // ── Reset form về trạng thái sạch trước khi điền ──
    $form.find('.auto-file-tags').remove();
    $form.find('input[name="pdf_url"]').val('');
    $form.find('input[name="excel_url"]').val('');
    $form.find('.chatbot-file-select:not(.chatbot-image-select) .name-file').text('');

    // ── Điền dữ liệu text từ biddingData ──
    if (biddingData) {
        [
            'customer_name',
            'email',
            'phone',
            'campus_area',
            'floor_area',
            'num_floors',
            'total_floor',

            // Project info
            'project_name',
            'project_type',
            'project_value',
            'province',
            'scale',
            'style',

            // File URLs
            'pdf_url',
            'excel_url',

            // Segment / budget info
            'budget_level',
            'segment_code',
            'segment_label',
            'segment_name',
            'template_group',
            'template_name',
            'unit_price_million',
            'unit_price_label',
        ].forEach((key) => {
            if (!$form.find(`[name="${key}"]`).length) {
                $form.append(`<input type="hidden" name="${key}">`);
            }

            $form.find(`[name="${key}"]`).val(biddingData[key] || '');
        });

        // Điền Tỉnh/thành phố
        if (biddingData.province) {
            $form.find('[name="province"]').val(biddingData.province);
        }

        // Điền Loại hình dự án
        if (biddingData.project_type) {
            const projectTypeValueMap = {
                'Căn hộ': 'can_ho',
                'Penthouse': 'penthouse',
                'Nhà phố': 'nha_pho',
                'Biệt thự': 'biet_thu',
                'Khách sạn': 'khach_san',
                'Resort': 'resort',
                'Căn hộ dịch vụ': 'can_ho_dich_vu',
                'Văn phòng': 'van_phong',
                'F&B': 'fb',
            };

            const typeValue =
                projectTypeValueMap[biddingData.project_type] ||
                biddingData.project_type ||
                '';

            if (typeValue) {
                $form.find('[name="project_type"]').val(typeValue);
            }
        }

        // Giá trị dự án — format số có dấu phân cách
        if (biddingData.project_value) {
            const n = parseInt(String(biddingData.project_value).replace(/\D/g, ''), 10);
            $form.find('[name="project_value"]').val(
                isNaN(n) ? biddingData.project_value : n.toLocaleString('vi-VN')
            );
        }

        // Tên dự án
        if (biddingData.project_name && !$form.find('[name="project_name"]').val()) {
            $form.find('[name="project_name"]').val(biddingData.project_name);
        }

        // Nếu không có project_name thì fallback theo project_type + customer_name
        if (
            !$form.find('[name="project_name"]').val() &&
            (biddingData.project_type || biddingData.customer_name)
        ) {
            const fallbackProjectName = [
                biddingData.project_type || 'Dự án',
                biddingData.customer_name ? `anh/chị ${biddingData.customer_name}` : '',
            ].filter(Boolean).join(' ');

            $form.find('[name="project_name"]').val(fallbackProjectName);
        }

        // ── Gắn file báo giá vào ô file đính kèm ──
        const $fileSelect = $form.find('.chatbot-file-select:not(.chatbot-image-select)');
        const autoFiles = [];

        if (biddingData.pdf_url) {
            autoFiles.push({
                url: biddingData.pdf_url,
                name: biddingData.pdf_url.split('/').pop().split('?')[0] || 'BaoGia_Dezon.pdf',
                icon: 'fa-file-pdf',
                color: '#ef4444',
                field: 'pdf_url',
            });
        }

        if (biddingData.excel_url) {
            autoFiles.push({
                url: biddingData.excel_url,
                name: biddingData.excel_url.split('/').pop().split('?')[0] || 'BaoGia_Dezon.xlsx',
                icon: 'fa-file-excel',
                color: '#16a34a',
                field: 'excel_url',
            });
        }

        if (autoFiles.length > 0) {
            autoFiles.forEach((f) => {
                if (!$fileSelect.find(`input[name="${f.field}"]`).length) {
                    $fileSelect.append(`<input type="hidden" name="${f.field}">`);
                }

                $fileSelect.find(`input[name="${f.field}"]`).val(f.url);
            });

            const $tagsWrap = jQuery('<div class="auto-file-tags"></div>');

            autoFiles.forEach((f) => {
                const $tag = jQuery(`
                    <div class="chatbot-file-tag" data-field="${f.field}">
                        <i class="fa-solid ${f.icon}" style="color:${f.color};"></i>
                        <span title="${f.name}">${f.name}</span>
                        <i class="fa-solid fa-xmark tag-remove"></i>
                    </div>
                `);

                $tag.find('.tag-remove').on('click', function(e) {
                    e.stopPropagation();

                    const field = $tag.data('field');
                    if (field) {
                        $fileSelect.find(`input[name="${field}"]`).val('');
                    }

                    $tag.remove();

                    if ($tagsWrap.children().length === 0) {
                        $tagsWrap.remove();
                    }

                    $fileSelect.find('.name-file').text('');
                });

                $tagsWrap.append($tag);
            });

            $fileSelect.find('input[type="file"]').before($tagsWrap);
            _updateChatbotFileLabel($fileSelect);
        }
    }

    // Guest vẫn được mở popup nhưng không tự fill thông tin cá nhân.
    // Bắt user tự nhập tên/email/sđt rồi mới được submit.
    if (!DezonChatData.isLoggedIn) {
        $form.find('[name="customer_name"]').val('');
        $form.find('[name="email"]').val('');
        $form.find('[name="phone"]').val('');
    }

    // ── Set ngày mặc định ──
    const today = new Date();

    const sixMonths = new Date(today);
    sixMonths.setMonth(sixMonths.getMonth() + 6);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const toVal = (d) =>
        d.getFullYear() + '-' +
        String(d.getMonth() + 1).padStart(2, '0') + '-' +
        String(d.getDate()).padStart(2, '0');

    const $openInput = $popup.find('#chatbot_bid_open_date');
    const $closeInput = $popup.find('#chatbot_bid_close_date');
    const $startInput = $popup.find('#chatbot_start_date');

    if (!$openInput.val()) {
        $openInput.val(toVal(today));
        $openInput.siblings('.date-text').text(today.toLocaleDateString('vi-VN'));
        $openInput.attr('min', toVal(today));
    }

    if (!$closeInput.val()) {
        $closeInput.val(toVal(sixMonths));
        $closeInput.siblings('.date-text').text(sixMonths.toLocaleDateString('vi-VN'));
    }

    if (!$startInput.val()) {
        $startInput.attr('min', toVal(tomorrow));
    }

    // ── Mở popup ──
    $popup.show();
    jQuery('body').addClass('popup-open');
}

// Helper: cập nhật label tổng số file
function _updateChatbotFileLabel($fileSelect) {
    // Không làm gì — không hiện text đếm
    $fileSelect.find('.name-file').text('');
}

// ── Đóng popup chatbot khi click nút X hoặc ngoài form ──
jQuery(document).on('click', '.popup_bidding.chatbot-bidding-trigger .close-bidding', function() {
    jQuery('.popup_bidding.chatbot-bidding-trigger').hide();
    jQuery('body').removeClass('popup-open');
});

jQuery(document).on('click', '.popup_bidding.chatbot-bidding-trigger', function(e) {
    if (!jQuery(e.target).closest('.wrap-form-content').length) {
        jQuery(this).hide();
        jQuery('body').removeClass('popup-open');
    }
});

// ── Toggle box form cho popup chatbot ──
jQuery(document).on('click', '.popup_bidding.chatbot-bidding-trigger .box_form .tag-form', function() {
    const $this = jQuery(this);
    $this.toggleClass('active');
    $this.next('.wrap-input').stop(true, true).slideToggle();
});


// ── File select cho popup chatbot ──
// ── XỬ LÝ LƯU TRỮ VÀ CỘNG DỒN FILE ĐÍNH KÈM ──
jQuery(document).on('change', '.popup_bidding.chatbot-bidding-trigger .file-select input[type="file"]', function(e) {
    const $input = jQuery(this);
    const $wrapper = $input.closest('.file-select');
    
    // Giữ thẻ chứa tags
    let $tagsWrap = $wrapper.find('.auto-file-tags');
    if (!$tagsWrap.length) {
        $tagsWrap = jQuery('<div class="auto-file-tags"></div>');
        $input.before($tagsWrap);
    }

    // Khởi tạo bộ nhớ tạm DataTransfer để cộng dồn file
    if (!this.dtAcc) this.dtAcc = new DataTransfer();

    // Nếu là user chủ động chọn file (không phải do JS trigger) thì cộng dồn vào bộ nhớ
    if (!e.isTrigger && this.files.length > 0) {
        for(let i = 0; i < this.files.length; i++) {
            this.dtAcc.items.add(this.files[i]);
        }
        // Gán ngược lại toàn bộ file đã cộng dồn vào input thật
        this.files = this.dtAcc.files; 
    }

    // Chỉ xóa các tag file user tải lên, giữ nguyên tag của Chatbot
    $tagsWrap.find('.chatbot-file-tag:not([data-field])').remove();

    // Render lại tag từ danh sách file thực tế đang có
    Array.from(this.files).forEach((f, index) => {
        let $tag;
        if (f.type.startsWith('image/')) {
            const reader = new FileReader();
            $tag = jQuery(`
                <div class="chatbot-file-tag" data-index="${index}">
                    <img src="" style="width:20px;height:20px;object-fit:cover;border-radius:3px;flex-shrink:0;">
                    <span title="${f.name}">${f.name}</span>
                    <i class="fa-solid fa-xmark tag-remove" style="cursor:pointer;color:#9ca3af;font-size:11px;flex-shrink:0;margin-left:2px;"></i>
                </div>
            `);
            reader.onload = (ev) => { $tag.find('img').attr('src', ev.target.result); };
            reader.readAsDataURL(f);
        } else {
            const { cls, color } = _getFileIconSimple(f.name);
            $tag = jQuery(`
                <div class="chatbot-file-tag" data-index="${index}">
                    <i class="fa-solid ${cls}" style="color:${color};font-size:13px;flex-shrink:0;"></i>
                    <span title="${f.name}">${f.name}</span>
                    <i class="fa-solid fa-xmark tag-remove" style="cursor:pointer;color:#9ca3af;font-size:11px;flex-shrink:0;margin-left:2px;"></i>
                </div>
            `);
        }

        // Logic xóa file chính xác
        $tag.find('.tag-remove').on('click', function(ev) {
            ev.stopPropagation();
            const newDt = new DataTransfer();
            const currentFiles = $input[0].files;
            
            // Lọc bỏ file vừa click X
            for(let i = 0; i < currentFiles.length; i++) {
                if (i !== index) newDt.items.add(currentFiles[i]);
            }
            
            // Cập nhật lại bộ nhớ và input
            $input[0].dtAcc = newDt;
            $input[0].files = newDt.files;
            
            // Trigger để render lại tags
            $input.trigger('change'); 
        });
        
        $tagsWrap.append($tag);
    });
});

function _getFileIconSimple(name) {
    const ext = (name.split('.').pop() || '').toLowerCase();
    if (ext === 'pdf')                return { cls: 'fa-file-pdf',   color: '#ef4444' };
    if (['xls','xlsx'].includes(ext)) return { cls: 'fa-file-excel', color: '#16a34a' };
    if (['doc','docx'].includes(ext)) return { cls: 'fa-file-word',  color: '#2563eb' };
    if (['zip','rar'].includes(ext))  return { cls: 'fa-file-zipper',color: '#d97706' };
    return { cls: 'fa-file-lines', color: '#6b7280' };
}

// ── dateInput cho popup chatbot ──
jQuery(document).on('click', '.popup_bidding.chatbot-bidding-trigger .dateInput', function() {
    this.showPicker();
});
jQuery(document).on('change', '.popup_bidding.chatbot-bidding-trigger .dateInput', function() {
    const value = jQuery(this).val();
    if (value) {
        const parts = value.split('-');
        jQuery(this).siblings('.date-text').text(`${parts[2]}/${parts[1]}/${parts[0]}`);
    }
});

jQuery(document).on('click', '.popup_bidding.chatbot-bidding-trigger .chatbot-bidding-submit-btn', function(e) {
    e.preventDefault();

    const $btn   = jQuery(this);
    const $popup = jQuery('.popup_bidding.chatbot-bidding-trigger');
    const $form  = $popup.find('.wrap-form-content');

    const formData = new FormData();
    formData.append('action', 'submit_bidding_form');
    formData.append('nonce',  window.bidding_ajax?.nonce || '');

    // Thu thập dữ liệu
    ['customer_name','email','phone','project_name','project_type',
    'project_value','province','bid_category','campus_area','floor_area',
    'num_floors','total_floor','start_date','end_date',
    'bid_open_date','bid_close_date',
    'pdf_url','excel_url',

    'budget_level',
    'segment_code',
    'segment_label',
    'segment_name',
    'template_group',
    'template_name',
    'unit_price_million',
    'unit_price_label'
    ].forEach(name => {
        const el = $form.find(`[name="${name}"]`)[0];
        formData.append(name, el ? el.value : '');
    });

     const fileEl  = $form.find('input[name="attachment_file[]"]')[0];
    const imageEl = $form.find('input[name="attachment_image[]"]')[0];
    
    // Thu thập file đính kèm
    if (fileEl && fileEl.files.length > 0) {
        for (let i = 0; i < fileEl.files.length; i++) {
            formData.append('attachment_file[]', fileEl.files[i]);
        }
    }
    // Thu thập ảnh đính kèm
    if (imageEl && imageEl.files.length > 0) {
        for (let i = 0; i < imageEl.files.length; i++) {
            formData.append('attachment_image[]', imageEl.files[i]);
        }
    }

    // Validate
    const required = [
        { name: 'customer_name', label: 'Tên khách hàng' },
        // /* DZ-DECK0916: email không bắt buộc */
        { name: 'phone',         label: 'Số điện thoại' },
        // { name: 'project_name',  label: 'Tên dự án' },
        // { name: 'project_type',  label: 'Loại hình dự án' },
        // { name: 'project_value', label: 'Giá trị dự án' },
        // { name: 'province',      label: 'Tỉnh/Thành phố' },
        // { name: 'bid_category',  label: 'Hạng mục mời thầu' },
        // { name: 'campus_area',   label: 'Diện tích khuôn viên' },
        // { name: 'floor_area',    label: 'Diện tích xây dựng' },
        // { name: 'total_floor',   label: 'Tổng diện tích sàn' },
        // { name: 'start_date',    label: 'Ngày dự tính khởi công' },
    ];

    // [FIX 1] Xóa toàn bộ viền đỏ cũ trước khi kiểm tra lại
    $form.find('.input-error').removeClass('input-error');

    for (const field of required) {
        if (!formData.get(field.name)) {
            showChatbotBiddingNotice('error', `Vui lòng nhập: <strong>${field.label}</strong>`);
            const $el = $form.find(`[name="${field.name}"]`);
            if ($el.length) {
                // [FIX 1] Tô viền đỏ cho ô bị trống
                $el.closest('.input-field').addClass('input-error');
                
                const $formContent = $popup.find('.wrap-form-content');
                $formContent.animate({
                    scrollTop: $el.offset().top - $formContent.offset().top + $formContent.scrollTop() - 100
                }, 300);
            }
            return;
        }
    }

    const emailVal = (formData.get('email') || '').trim();

    if (emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        showChatbotBiddingNotice('error', 'Vui lòng nhập <strong>Email</strong> hợp lệ (VD: name@email.com)');
        const $emailField = $form.find('[name="email"]');
        $emailField.closest('.input-field').addClass('input-error');
        const $formContentEmail = $popup.find('.wrap-form-content');
        $formContentEmail.animate({
            scrollTop: $emailField.offset().top - $formContentEmail.offset().top + $formContentEmail.scrollTop() - 100
        }, 300);
        return;
    }

    // Validate phone — tối thiểu 10 số
    const phoneVal = (formData.get('phone') || '').replace(/\D/g, '');
    if (phoneVal.length < 10) {
        showChatbotBiddingNotice('error', 'Vui lòng nhập <strong>Số điện thoại</strong> hợp lệ (tối thiểu 10 số)');
        $form.find('[name="phone"]').closest('.input-field').addClass('input-error');
        const $formContent = $popup.find('.wrap-form-content');
        $formContent.animate({
            scrollTop: $form.find('[name="phone"]').offset().top - $formContent.offset().top + $formContent.scrollTop() - 100
        }, 300);
        return;
    }

    // Gửi AJAX
    $btn.prop('disabled', true).text('Đang gửi...');

    jQuery.ajax({
        url         : window.bidding_ajax?.ajax_url || '/wp-admin/admin-ajax.php',
        method      : 'POST',
        data        : formData,
        processData : false,
        contentType : false,
        success: function(response) {
            if (response.success) {
            const permalink = response.data.permalink || '';
            const linkHtml = permalink
                ? ` <a href="${permalink}" style="color:#065f46;font-weight:600;text-decoration:underline;" target="_blank">Xem chi tiết dự án</a>`
                : '';
            showChatbotBiddingNotice('success', response.data.message + linkHtml);
            $btn.text('Đã gửi thành công');
            $btn.prop('disabled', true);

            // ── Xóa bot message __BIDDING_PROMPT__ khỏi DOM và currentMessages ──
            const biddingPromptIdx = currentMessages.findIndex(m => m.text === '__BIDDING_PROMPT__');
            if (biddingPromptIdx !== -1) {
                const biddingMsgId = currentMessages[biddingPromptIdx].id;
                const biddingMsgEl = document.getElementById(biddingMsgId);
                if (biddingMsgEl) biddingMsgEl.remove();
                currentMessages.splice(biddingPromptIdx, 1);
                localStorage.setItem('chat_msgs_' + sessionId, JSON.stringify(currentMessages));
            }

            // ── Append bot message thành công với link dự án ──
            const successText = permalink
                ? `Đã gửi thông tin mời thầu thành công! [Xem chi tiết dự án](${permalink})`
                : `Đã gửi thông tin mời thầu thành công!`;
                appendAndSaveMessage('bot', successText);
                scrollToBottom();

                setTimeout(() => {
                    $popup.hide();
                    jQuery('body').removeClass('popup-open');
                }, 800);

                // Clear toàn bộ input text, email, tel, number, select
                $form.find('input:not([type="hidden"]):not([type="file"]), select, textarea').val('').prop('selectedIndex', 0);
                // Xóa tag file hiển thị
                $form.find('.auto-file-tags').remove();
                // Xóa hidden URL (PDF/Excel từ chatbot)
                $form.find('input[type="hidden"]').val('');
                // Xóa text ngày tháng custom
                $form.find('.date-text').text('');
                // Xóa tên file hiển thị
                $form.find('.name-file').text('');
                // Reset file input (cách duy nhất hoạt động cross-browser)
                $form.find('input[type="file"]').each(function() {
                    jQuery(this).val('');
                    this.dtAcc = new DataTransfer(); // Reset bộ nhớ tích lũy file
                });
                // Xóa notice sau 5 giây
                setTimeout(() => {
                    $btn.prop('disabled', false).text('Gửi thông tin mời thầu');
                }, 5000);
                
            } else {
                showChatbotBiddingNotice('error', response.data?.message || 'Đã có lỗi xảy ra.');
                $btn.prop('disabled', false).text('Gửi thông tin mời thầu');
            }
        },
        error: function() {
            showChatbotBiddingNotice('error', 'Kết nối thất bại. Vui lòng thử lại.');
            $btn.prop('disabled', false).text('Gửi thông tin mời thầu');
        }
    });
});

// [BỔ SUNG CHO FIX 1] Xóa viền đỏ ngay khi user bắt đầu gõ hoặc chọn giá trị
jQuery(document).on('input change', '.popup_bidding.chatbot-bidding-trigger input, .popup_bidding.chatbot-bidding-trigger select', function() {
    jQuery(this).closest('.input-field').removeClass('input-error');
});

// Chỉ cho nhập số ở ô số điện thoại popup mời thầu
jQuery(document).on('input', '.popup_bidding.chatbot-bidding-trigger input[name="phone"]', function() {
    this.value = this.value.replace(/\D/g, '').slice(0, 11);
});

function showChatbotBiddingNotice(type, message) {
    jQuery('.popup_bidding.chatbot-bidding-trigger .chatbot-bidding-notice').remove();
    const bgColor = type === 'success' ? '#d1fae5' : '#fee2e2';
    const bdColor = type === 'success' ? '#10b981' : '#ef4444';
    const txColor = type === 'success' ? '#065f46' : '#991b1b';
    const icon    = type === 'success' ? '✓' : '✕';
    const $notice = jQuery(`
        <div class="chatbot-bidding-notice" style="
            background:${bgColor};border:1px solid ${bdColor};color:${txColor};
            border-radius:10px;padding:12px 16px;margin-bottom:16px;font-size:14px;
            line-height:1.5;display:flex;gap:8px;align-items:flex-start;">
            <strong>${icon}</strong><span>${message}</span>
        </div>
    `);
    jQuery('.popup_bidding.chatbot-bidding-trigger .btn-send').before($notice);
}

function closeBiddingPopup() {
    const popup = document.getElementById('chatbot-bidding-popup');
    if (popup) popup.style.display = 'none';
    document.body.style.overflow = '';
}

// Đóng khi click overlay
document.getElementById('chatbot-bidding-popup')
    ?.querySelector('.cbp-overlay')
    ?.addEventListener('click', closeBiddingPopup);

// Đóng khi click nút X
document.getElementById('chatbot-bidding-popup')
    ?.querySelector('.cbp-close')
    ?.addEventListener('click', closeBiddingPopup);

// Đóng khi bấm Escape
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeBiddingPopup();
});

// Toggle collapse các section
document.querySelectorAll('#chatbot-bidding-popup .cbp-section-header').forEach(header => {
    header.addEventListener('click', function() {
        this.closest('.cbp-section').classList.toggle('collapsed');
    });
});

// File input — hiển thị tên file
document.querySelectorAll('#chatbot-bidding-popup .cbp-file-wrap input[type="file"]').forEach(input => {
    input.addEventListener('change', function() {
        const nameEl = this.closest('.cbp-file-wrap').querySelector('.cbp-file-name');
        if (!nameEl) return;
        if (this.files.length === 0) { nameEl.textContent = 'Chưa chọn file'; return; }
        if (this.files.length === 1) { nameEl.textContent = this.files[0].name; return; }
        nameEl.textContent = this.files.length + ' file đã chọn';
    });
});

// ── Submit form mời thầu ──
document.getElementById('cbp-submit-btn')?.addEventListener('click', async function() {
    const popup  = document.getElementById('chatbot-bidding-popup');
    const box    = popup.querySelector('.cbp-box');
    const btn    = this;
    const notice = document.getElementById('cbp-notice');

    const showNotice = (type, msg) => {
        notice.className = 'cbp-notice ' + type;
        notice.innerHTML = msg;
        notice.style.display = 'block';
        notice.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };

    const get = name => (box.querySelector(`[name="${name}"]`)?.value || '').trim();

    // Validate
    const required = [
        { name: 'customer_name', label: 'Tên khách hàng' },
        // /* DZ-DECK0916: email không bắt buộc */
        { name: 'phone',         label: 'Số điện thoại' },
        // { name: 'project_name',  label: 'Tên dự án' },
        // { name: 'project_type',  label: 'Loại hình dự án' },
        // { name: 'project_value', label: 'Giá trị dự án' },
        // { name: 'province',      label: 'Tỉnh/Thành phố' },
        // { name: 'bid_category',  label: 'Hạng mục mời thầu' },
        // { name: 'campus_area',   label: 'Diện tích khuôn viên' },
        // { name: 'floor_area',    label: 'Diện tích xây dựng' },
        // { name: 'total_floor',   label: 'Tổng diện tích sàn' },
        // { name: 'start_date',    label: 'Ngày dự tính khởi công' },
    ];

    for (const f of required) {
        if (!get(f.name)) {
            showNotice('error', `Vui lòng nhập: <strong>${f.label}</strong>`);
            return;
        }
    }

    // Build FormData
    const formData = new FormData();
    formData.append('action', 'submit_bidding_form');
    formData.append('nonce', window.bidding_ajax?.nonce || '');

    ['customer_name','email','phone','project_name','project_type',
    'project_value','province','bid_category','campus_area','floor_area',
    'num_floors','total_floor','start_date','end_date',
    'bid_open_date','bid_close_date',

    'budget_level',
    'segment_code',
    'segment_label',
    'segment_name',
    'template_group',
    'template_name',
    'unit_price_million',
    'unit_price_label'
    ].forEach(n => formData.append(n, get(n)));

    // Files
    const fileInput  = box.querySelector('input[name="attachment_file[]"]');
    const imageInput = box.querySelector('input[name="attachment_image[]"]');
    if (fileInput?.files.length)  [...fileInput.files].forEach(f  => formData.append('attachment_file[]', f));
    if (imageInput?.files.length) [...imageInput.files].forEach(f => formData.append('attachment_image[]', f));

    // Gửi
    btn.disabled = true;
    btn.textContent = 'Đang gửi...';

    try {
        const res  = await fetch(window.bidding_ajax?.ajax_url || '/wp-admin/admin-ajax.php', {
            method: 'POST', body: formData
        });
        const data = await res.json();

        if (data.success) {
            showNotice('success', '✓ Gửi thông tin mời thầu thành công! Chúng tôi sẽ liên hệ với bạn sớm nhất.');
            btn.textContent = 'Đã gửi thành công';
        } else {
            showNotice('error', '✕ ' + (data.data?.message || 'Đã có lỗi xảy ra.'));
            btn.disabled = false;
            btn.textContent = 'Gửi thông tin mời thầu';
        }
    } catch (err) {
        showNotice('error', '✕ Kết nối thất bại. Vui lòng thử lại.');
        btn.disabled = false;
        btn.textContent = 'Gửi thông tin mời thầu';
    }
});

window.handleLoginForCurrentPendingAction = function() {
    const lastUserMsg = [...currentMessages].reverse().find(m => m.role === 'user');
    const lastCommand = lastUserMsg?.text || lastUserMsg?.content || inputField.value || '';

    let action = 'restore_chat';
    let exportType = null;

    const cmd = lastCommand.toLowerCase();

    if (cmd.includes('excel') || cmd.includes('xlsx')) {
        action = 'export_full_excel'; // <-- Đổi ở đây
        exportType = 'full_excel';
    } else if (cmd.includes('pdf') || cmd.includes('xuất file') || cmd.includes('xuất báo giá')) {
        action = 'export_full_pdf'; // <-- Đổi ở đây
        exportType = 'full_pdf';
    } else if (cmd.includes('mời thầu') || cmd.includes('gửi mời thầu')) {
        action = 'bidding';
        exportType = 'bidding';
    } else if (
        cmd.includes('bóc tách') ||
        cmd.includes('chi tiết hơn') ||
        cmd.includes('xem chi tiết')
    ) {
        action = 'detail_request';
    }

    redirectToLoginWithResume(action, {
        exportType,
        lastCommand,
    });
};

window.handleLoginForPDF = function() {
    if (DezonChatData.isLoggedIn) {
        inputField.value = 'Xuất file PDF báo giá cho tôi';
        sendMessage();
        return;
    }

    redirectToLoginWithResume('export_pdf', {
        exportType: 'pdf',
        lastCommand: 'Xuất file PDF báo giá cho tôi',
    });
};

window.handleLoginForExport = function(type) {
    let action = 'restore_chat';

    if (type === 'table_pdf') action = 'export_table_pdf';
    else if (type === 'table_excel') action = 'export_table_excel';
    else if (type === 'pdf' || type === 'full_pdf') action = 'export_full_pdf';
    else if (type === 'excel' || type === 'full_excel') action = 'export_full_excel';
    else if (type === 'bidding') action = 'bidding';

    redirectToLoginWithResume(action, {
        exportType: type,
        lastCommand:
            type.includes('excel')
                ? 'Xuất file Excel báo giá cho tôi'
                : type === 'bidding'
                    ? 'Gửi mời thầu'
                    : 'Xuất file PDF báo giá cho tôi',
    });
};

    sendBtn.addEventListener('click', sendMessage);

    // ==========================================
    // EXPORT PDF CHO BẢNG HIỆN TẠI
    // ==========================================

function loadPdfLibraries() {
    const loadScript = (src, key) => {
        return new Promise((resolve, reject) => {
            if (window[key]) return resolve();

            const existing = document.querySelector(`script[data-lib="${key}"]`);
            if (existing) {
                existing.addEventListener('load', resolve);
                existing.addEventListener('error', reject);
                return;
            }

            const script = document.createElement('script');
            script.src = src;
            script.async = true;
            script.dataset.lib = key;

            script.onload = resolve;
            script.onerror = () => reject(new Error(`Không tải được thư viện ${key}`));

            document.head.appendChild(script);
        });
    };

    return Promise.all([
        loadScript(
            'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
            'html2canvas'
        ),
        loadScript(
            'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
            'jspdf'
        )
    ]);
}

    function getCurrentTableForExport(button) {
        const botContent = button.closest('.bot-content');
        if (!botContent) return null;

        const exportRow = button.parentElement;
        if (!exportRow) return null;

        // Tìm block table nằm ngay trước cụm nút Xuất PDF / Excel
        let tableBlock = exportRow.previousElementSibling;

        while (tableBlock && !tableBlock.querySelector('table')) {
            tableBlock = tableBlock.previousElementSibling;
        }

        // Fallback: nếu marked tách cụm nút khỏi bảng (blank line trong HTML) khiến bảng
        // không còn là sibling, tìm bảng gần nhất đứng TRƯỚC nút trong cùng bot-content.
        if (!tableBlock) {
            const priorTables = Array.from(botContent.querySelectorAll('table')).filter(t =>
                (button.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_PRECEDING) !== 0
            );
            const nearest = priorTables[priorTables.length - 1];
            if (nearest) {
                tableBlock = nearest.closest('.table-scroll-wrapper') || nearest.parentElement || nearest;
            }
        }

        if (!tableBlock) return null;

        const exportWrapper = document.createElement('div');
        exportWrapper.style.cssText = `
            background:#fff;
            color:#111;
            padding:18px;
            font-family:Arial, sans-serif;
            width:100%;
            box-sizing:border-box;
        `;

        // Nếu phía trên table có header section như "III. XÂY DỰNG" thì lấy kèm
        const maybeHeader = tableBlock.previousElementSibling;
        if (
            maybeHeader &&
            !maybeHeader.querySelector('table') &&
            !maybeHeader.querySelector('.dz-export-btn') &&
            maybeHeader.textContent.trim()
        ) {
            const headerClone = maybeHeader.cloneNode(true);
            exportWrapper.appendChild(headerClone);
        }

        const tableClone = tableBlock.cloneNode(true);

        tableClone.style.overflow = 'visible';
        tableClone.style.maxHeight = 'none';
        tableClone.style.height = 'auto';
        tableClone.style.width = '100%';

        // Fix wrapper do frontend tự bọc table
        tableClone.querySelectorAll('.table-scroll-wrapper').forEach(el => {
            el.style.overflow = 'visible';
            el.style.width = '100%';
        });

        tableClone.querySelectorAll('table').forEach(table => {
            table.style.width = '100%';
            table.style.maxWidth = '100%';
            table.style.borderCollapse = 'collapse';
        });

        tableClone.querySelectorAll('img').forEach(img => {
            img.crossOrigin = 'anonymous';
            img.style.maxWidth = img.style.maxWidth || '70px';
            img.style.maxHeight = img.style.maxHeight || '36px';
        });

        exportWrapper.appendChild(tableClone);

        // Nếu sau cụm nút có dòng lưu ý thì lấy kèm
        const maybeNote = exportRow.nextElementSibling;
        if (
            maybeNote &&
            maybeNote.tagName === 'P' &&
            maybeNote.textContent.trim()
        ) {
            exportWrapper.appendChild(maybeNote.cloneNode(true));
        }

        return exportWrapper;
    }

function getLatestQuotationDataForPDF() {
    if (lastQuotationData) return lastQuotationData;
    if (lastBiddingData) return lastBiddingData;

    try {
        const savedPdfData = JSON.parse(
            localStorage.getItem('dezon_last_pdf_data_' + sessionId) || 'null'
        );
        if (savedPdfData) return savedPdfData;
    } catch (e) {}

    try {
        const savedBiddingData = JSON.parse(
            localStorage.getItem('dezon_last_bidding_data_' + sessionId) || 'null'
        );
        if (savedBiddingData) return savedBiddingData;
    } catch (e) {}

    for (let i = currentMessages.length - 1; i >= 0; i--) {
        const metadata = currentMessages[i].metadata || {};
        if (metadata.quotationData) return metadata.quotationData;
        if (metadata.biddingData) return metadata.biddingData;
    }

    return {};
}

function getQuotationDataByButton(button) {
    const msgRow = button.closest('.message-row');
    const msgId = button.dataset.messageId || msgRow?.id;

    if (msgId) {
        const msg = currentMessages.find(m =>
            m.id === msgId ||
            m.messageId === msgId
        );

        if (msg?.metadata?.quotationData) {
            return msg.metadata.quotationData;
        }

        if (msg?.metadata?.pdfData) {
            return msg.metadata.pdfData;
        }

        if (msg?.metadata?.biddingData) {
            return msg.metadata.biddingData;
        }
    }

    // Fallback cuối cùng cho chat cũ chưa có metadata
    return getLatestQuotationDataForPDF();
}

// Tìm và thay toàn bộ hàm này:
function buildProjectInfoForPDF(inputData = null) {
    const data = inputData || getLatestQuotationDataForPDF() || {};

    const customerData = data.customerData || {};
    const meta = data.meta || {};

    const pick = (...values) => {
        for (const value of values) {
            if (value !== undefined && value !== null && String(value).trim() !== '') {
                return value;
            }
        }
        return '';
    };

    const name = pick(
        customerData.name,
        data.customer_name,
        data.customerName,
        data.name,
        DezonChatData.userInfo?.name
    );

    const phone = pick(
        customerData.phone,
        data.phone,
        data.customer_phone,
        data.customerPhone,
        DezonChatData.userInfo?.phone
    );

    const email = pick(
        customerData.email,
        data.email,
        data.customer_email,
        data.customerEmail,
        DezonChatData.userInfo?.email
    );

    const province = pick(
        customerData.province,
        data.province,
        data.location,
        data.address,
        data.city
    );

    const needs = pick(
        customerData.needs,
        data.needs,
        data.project_need,
        data.projectNeed,
        'Xây mới'
    );

    const totalArea = pick(
        customerData.totalArea,
        meta.dtBaoGiaXayDung,
        data.dt_bao_gia_xay_dung,
        data.floor_area,
        data.total_area,
        data.totalArea
    );

    const scale = pick(
        customerData.scale,
        data.scale,
        data.project_scale,
        data.project_name
    );

    const floors = pick(
        data.floors,
        data.num_floors,
        data.numFloors
    );

    const width = pick(
        data.width,
        data.project_width
    );

    const length = pick(
        data.length,
        data.project_length
    );

    const style = pick(
        data.style,
        data.design_style,
        data.project_style
    );

    const segmentCode = pick(
        data.segment_code,
        data.segmentCode,
        data.budget_level,
        data.budgetLevel,
        data?.meta?.segmentCode,
        data?.meta?.budgetLevel,
        ''
    );

    const budgetLevel = segmentCode;

    const segmentName = pick(
        data.segment_name,
        data.segmentName,
        ''
    );

    const segmentLabel = pick(
        data.segment_label,
        data.segmentLabel,
        ''
    );

    const templateGroup = pick(
        data.template_group,
        data.templateGroup,
        ''
    );

    const templateName = pick(
        data.template_name,
        data.templateName,
        ''
    );

    const unitPriceMillion = pick(
        data.unit_price_million,
        data.unitPriceMillion,
        ''
    );

    const unitPriceLabel = pick(
        data.unit_price_label,
        data.unitPriceLabel,
        ''
    );

    const dtBaoGiaXayDung = pick(
        meta.dtBaoGiaXayDung,
        data.dt_bao_gia_xay_dung,
        data.floor_area,
        totalArea
    );

    const dtSuDung = pick(
        meta.dtSuDung,
        data.dt_su_dung,
        data.total_floor,
        data.totalFloor
    );

    const projectType = pick(
        data.project_type,
        data.projectType,
        customerData.projectType
    );

    const projectName = pick(
        data.project_name,
        data.projectName,
        scale
    );

    const projectValue = pick(
        data.project_value,
        data.projectValue,
        data.estimatedTotal,
        data.totalRaw,
        data.total
    );

    return {
        customerData: {
            name,
            phone,
            email,
            province,
            location: province,
            needs,
            totalArea,
            scale,
        },

        meta: {
            dtBaoGiaXayDung,
            dtSuDung,
        },

        // Giữ thêm top-level để backend PDF/Excel đọc kiểu nào cũng có data
        name,
        phone,
        email,
        province,
        location: province,

        width,
        length,
        floors,
        style,
        budgetLevel,

        projectType,
        projectName,
        projectValue,

        createdAt: new Date().toISOString(),
    };
}

function dzGetLastEstimatedTotal() {
    try {
        const allBotMsgs = currentMessages.filter(m => m.role === 'bot');
        for (let i = allBotMsgs.length - 1; i >= 0; i--) {
            const t = allBotMsgs[i].text || '';
            const match = t.match(/[\d.,]+\s*[-\u2013]\s*[\d.,]+\s*VN\u0110/);
            if (match) return match[0];
        }
    } catch (e) {}
    return '';
}

async function exportCurrentTablePDF(button) {
    // ── [MỚI] Chặn nếu chưa đăng nhập ──
    // if (!DezonChatData.isLoggedIn) {
    //     // Lưu lại button để sau login tự chạy lại
    //     sessionStorage.setItem('pending_export_type', 'table_pdf');

    //     const msgId = 'msg-login-for-export-' + Date.now();
    //     const msgDiv = document.createElement('div');
    //     msgDiv.id = msgId;
    //     msgDiv.className = 'message-row bot-row anim-fade-in';
    //     msgDiv.innerHTML = `
    //         <div class="bot-msg-wrap">
    //             <div class="bot-content">
    //                 <p>Anh/chị cần <strong>đăng nhập</strong> để xuất file PDF nhé!</p>
    //                 <button onclick="handleLoginForExport('table_pdf')"
    //                     style="display:inline-flex;align-items:center;gap:8px;margin-top:10px;
    //                         padding:10px 20px;background:#000;color:#fff;border:none;
    //                         border-radius:10px;cursor:pointer;font-size:14px;font-weight:600;">
    //                     🔐 Đăng nhập ngay
    //                 </button>
    //             </div>
    //         </div>`;
    //     messagesBox.appendChild(msgDiv);
    //     scrollToBottom();
    //     return;
    // }

    const originalHTML = button.innerHTML;
    try {
        button.disabled = true;
        button.innerHTML = 'Đang xuất PDF...';

        const exportContent = getCurrentTableForExport(button);

        if (!exportContent) {
            alert('Không tìm thấy bảng để xuất PDF.');
            return;
        }

        const exportType = button.dataset.exportType || 'detail-pdf';

        const fileName = exportType === 'summary'
            ? 'dezon-bang-bao-gia-tong.pdf'
            : 'dezon-bang-chi-tiet-hang-muc.pdf';

        const quotationData = getQuotationDataByButton(button);
        const projectInfo = buildProjectInfoForPDF(quotationData);


        let _dzExpTok = '';
        try {
            const _tr = await fetch(DezonChatData.ajaxUrl, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ action: 'dezon_export_token', nonce: DezonChatData.nonce }) });
            const _tj = await _tr.json();
            _dzExpTok = (_tj && _tj.data && _tj.data.token) || '';
        } catch (e) {}

        const response = await fetch('https://api-chat.dezon.vn/api/chat/export-current-table-pdf', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-dezon-export-token': _dzExpTok,
            },
            body: JSON.stringify({
                html: exportContent.outerHTML,
                fileName,
                exportType,
                projectInfo,
                sessionId,
                saveToLibrary: !!(DezonChatData.isLoggedIn && DezonChatData.userInfo?.email),
                userInfo: (DezonChatData.isLoggedIn && DezonChatData.userInfo) ? DezonChatData.userInfo : null,
                estimatedTotal: dzGetLastEstimatedTotal(),
                quotationData: quotationData || null,
            }),
        });

        if (!response.ok) {
            const errText = await response.text();
            throw new Error(errText || 'Export PDF failed');
        }

        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;

        document.body.appendChild(a);
        a.click();

        } catch (err) {
        console.error('[EXPORT PDF] Lỗi:', err);
        alert('Không xuất được PDF. Vui lòng thử lại.');
    } finally {
        button.disabled = false;
        button.innerHTML = originalHTML;
    }

    /* Lưu thư viện: backend export tự ghi file /uploads + lưu record (cờ saveToLibrary trong body export) */
}

function loadXlsxLibrary() {
    return new Promise((resolve, reject) => {
        if (window.XLSX) return resolve();

        const existing = document.querySelector('script[data-lib="xlsx"]');
        if (existing) {
            existing.addEventListener('load', resolve);
            existing.addEventListener('error', reject);
            return;
        }

        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
        script.async = true;
        script.dataset.lib = 'xlsx';

        script.onload = resolve;
        script.onerror = () => reject(new Error('Không tải được thư viện XLSX'));

        document.head.appendChild(script);
    });
}

function tableToSheetData(table) {
    const rows = Array.from(table.rows);
    const aoa = [];
    const merges = [];
    const occupied = {};

    rows.forEach((tr, r) => {
        if (!aoa[r]) aoa[r] = [];

        let c = 0;

        Array.from(tr.cells).forEach(cell => {
            while (occupied[`${r},${c}`]) c++;

            const rowspan = parseInt(cell.getAttribute('rowspan') || '1', 10);
            const colspan = parseInt(cell.getAttribute('colspan') || '1', 10);

            const text = cell.innerText
                .replace(/\s+\n/g, '\n')
                .replace(/\n\s+/g, '\n')
                .replace(/[ \t]+/g, ' ')
                .trim();

            aoa[r][c] = text;

            if (rowspan > 1 || colspan > 1) {
                merges.push({
                    s: { r, c },
                    e: { r: r + rowspan - 1, c: c + colspan - 1 }
                });
            }

            for (let rr = r; rr < r + rowspan; rr++) {
                if (!aoa[rr]) aoa[rr] = [];

                for (let cc = c; cc < c + colspan; cc++) {
                    occupied[`${rr},${cc}`] = true;

                    if (rr !== r || cc !== c) {
                        aoa[rr][cc] = aoa[rr][cc] || '';
                    }
                }
            }

            c += colspan;
        });
    });

    return { aoa, merges };
}

function applyExcelStyle(ws, aoa) {
    const range = XLSX.utils.decode_range(ws['!ref']);

    ws['!cols'] = [];

    for (let C = range.s.c; C <= range.e.c; C++) {
        let maxLen = 10;

        for (let R = range.s.r; R <= range.e.r; R++) {
            const value = aoa[R]?.[C] || '';
            const len = String(value).length;

            if (len > maxLen) maxLen = Math.min(len, 45);
        }

        ws['!cols'][C] = {
            wch: maxLen + 2
        };
    }

    for (let R = range.s.r; R <= range.e.r; R++) {
        for (let C = range.s.c; C <= range.e.c; C++) {
            const addr = XLSX.utils.encode_cell({ r: R, c: C });

            if (!ws[addr]) continue;

            ws[addr].s = {
                alignment: {
                    vertical: 'center',
                    wrapText: true
                },
                border: {
                    top: { style: 'thin', color: { rgb: 'E5E7EB' } },
                    bottom: { style: 'thin', color: { rgb: 'E5E7EB' } },
                    left: { style: 'thin', color: { rgb: 'E5E7EB' } },
                    right: { style: 'thin', color: { rgb: 'E5E7EB' } }
                }
            };

            if (R === 0 || R === 1) {
                ws[addr].s.font = { bold: true };
                ws[addr].s.fill = {
                    fgColor: { rgb: 'F3F4F6' }
                };
            }
        }
    }
}

async function exportCurrentTableExcel(button) {
    // ── [MỚI] Chặn nếu chưa đăng nhập ──
//    if (!DezonChatData.isLoggedIn) {
//     sessionStorage.setItem('pending_export_type', 'table_excel');

//     const msgId = 'msg-login-for-export-' + Date.now();
//     const msgDiv = document.createElement('div');
//     msgDiv.id = msgId;
//     msgDiv.className = 'message-row bot-row anim-fade-in';
//     msgDiv.innerHTML = `
//         <div class="bot-msg-wrap">
//             <div class="bot-content">
//                 <p>Anh/chị cần <strong>đăng nhập</strong> để xuất file Excel nhé!</p>
//                 <button onclick="handleLoginForExport('table_excel')"
//                     style="display:inline-flex;align-items:center;gap:8px;margin-top:10px;
//                            padding:10px 20px;background:#000;color:#fff;border:none;
//                            border-radius:10px;cursor:pointer;font-size:14px;font-weight:600;">
//                     🔐 Đăng nhập ngay
//                 </button>
//             </div>
//         </div>`;
//     messagesBox.appendChild(msgDiv);
//     scrollToBottom();
//     return;
// }

    const originalHTML = button.innerHTML;
    try {
        button.disabled = true;
        button.innerHTML = 'Đang xuất Excel...';

        const exportContent = getCurrentTableForExport(button);

        if (!exportContent) {
            alert('Không tìm thấy bảng để xuất Excel.');
            return;
        }

        const exportType = button.dataset.exportType || 'detail-excel';

        const fileName = exportType === 'summary-excel'
            ? 'dezon-bang-bao-gia-tong.xlsx'
            : 'dezon-bang-chi-tiet-hang-muc.xlsx';

        const quotationData = getQuotationDataByButton(button);
        const projectInfo = buildProjectInfoForPDF(quotationData);

        let _dzExpTok = '';
        try {
            const _tr = await fetch(DezonChatData.ajaxUrl, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ action: 'dezon_export_token', nonce: DezonChatData.nonce }) });
            const _tj = await _tr.json();
            _dzExpTok = (_tj && _tj.data && _tj.data.token) || '';
        } catch (e) {}

        const response = await fetch('https://api-chat.dezon.vn/api/chat/export-current-table-excel', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-dezon-export-token': _dzExpTok,
            },
            body: JSON.stringify({
                html: exportContent.outerHTML,
                fileName,
                projectInfo,
                exportType,
                sessionId,
                saveToLibrary: !!(DezonChatData.isLoggedIn && DezonChatData.userInfo?.email),
                userInfo: (DezonChatData.isLoggedIn && DezonChatData.userInfo) ? DezonChatData.userInfo : null,
                estimatedTotal: dzGetLastEstimatedTotal(),
                quotationData: quotationData || null,
            }),
        });

        if (!response.ok) {
            const errText = await response.text();
            throw new Error(errText || 'Export Excel failed');
        }

        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;

        document.body.appendChild(a);
        a.click();

        } catch (err) {
            console.error('[EXPORT EXCEL] Lỗi:', err);
            alert('Không xuất được Excel. Vui lòng thử lại.');
    } finally {
        button.disabled = false;
        button.innerHTML = originalHTML;
    }

    /* Lưu thư viện: backend export tự ghi file /uploads + lưu record (cờ saveToLibrary trong body export) */
}
    document.addEventListener('click', function(e) {
    const btn = e.target.closest('.quote-send-bidding-btn');
    if (!btn) return;

    e.preventDefault();

    const index = Number(btn.dataset.pairIndex);
    const pair = window.dezonQuotePairs?.[index];

    if (!pair) {
        alert('Không tìm thấy báo giá để gửi mời thầu.');
        return;
    }

    const sourceFile = pair.pdf || pair.excel;

    const biddingData =
        sourceFile?.biddingData ||
        sourceFile?.metadata?.biddingData ||
        sourceFile?.quotationData?.biddingData ||
        lastBiddingData;

    if (!biddingData) {
        alert('Báo giá này chưa có dữ liệu mời thầu. Vui lòng tạo hoặc xuất lại báo giá.');
        return;
    }

    const pdfUrl = pair.pdf?.fileUrl || biddingData.pdf_url || '';
    const excelUrl = pair.excel?.fileUrl || biddingData.excel_url || '';

    openBiddingPage({
        ...biddingData,
        pdf_url: pdfUrl,
        excel_url: excelUrl,
    });
});

function normalizeBiddingDataForForm(data = null, tableScope = document) {
    if (!data && !lastBiddingData) return null;

    const extractProjectValueFromTable = () => {
        if (!tableScope) return '';

        const text = tableScope.innerText || tableScope.textContent || '';

        // Ưu tiên lấy dòng tổng chi phí
        const totalLineMatch = text.match(
            /TỔNG\s+CHI\s+PHÍ\s+DỰ\s+KIẾN[\s\S]{0,80}?([\d.,]+\s*(?:[-–]\s*[\d.,]+)?\s*VNĐ)/i
        );

        if (totalLineMatch?.[1]) {
            return totalLineMatch[1].trim();
        }

        // Fallback: lấy số tiền lớn nhất trong block table
        const moneyMatches = text.match(/[\d.,]+\s*(?:[-–]\s*[\d.,]+)?\s*VNĐ/gi) || [];

        if (!moneyMatches.length) return '';

        return moneyMatches[moneyMatches.length - 1].trim();
    };

    const normalizeProjectValue = (value) => {
        if (!value) return '';

        const str = String(value).trim();

        // Nếu là khoảng giá: "6.443.850.000 - 8.718.150.000 VNĐ"
        // thì lấy số đầu làm giá trị dự án để fill form.
        const firstNumber = str.match(/[\d.,]+/);
        if (!firstNumber) return str;

        return firstNumber[0];
    };

    const getSegmentFields = (source = {}) => {
        const segmentCode =
            source?.segment_code ||
            source?.segmentCode ||
            source?.budget_level ||
            source?.budgetLevel ||
            source?.meta?.segmentCode ||
            source?.meta?.budgetLevel ||
            lastBiddingData?.segment_code ||
            lastBiddingData?.segmentCode ||
            lastBiddingData?.budget_level ||
            lastBiddingData?.budgetLevel ||
            '';

        return {
            segment_code: segmentCode,

            budget_level:
                source?.budget_level ||
                source?.budgetLevel ||
                segmentCode ||
                '',

            segment_name:
                source?.segment_name ||
                source?.segmentName ||
                source?.meta?.segmentName ||
                lastBiddingData?.segment_name ||
                lastBiddingData?.segmentName ||
                '',

            segment_label:
                source?.segment_label ||
                source?.segmentLabel ||
                source?.meta?.segmentLabel ||
                lastBiddingData?.segment_label ||
                lastBiddingData?.segmentLabel ||
                '',

            template_group:
                source?.template_group ||
                source?.templateGroup ||
                source?.meta?.templateGroup ||
                lastBiddingData?.template_group ||
                lastBiddingData?.templateGroup ||
                '',

            template_name:
                source?.template_name ||
                source?.templateName ||
                source?.meta?.templateName ||
                lastBiddingData?.template_name ||
                lastBiddingData?.templateName ||
                '',

            unit_price_million:
                source?.unit_price_million ||
                source?.unitPriceMillion ||
                source?.meta?.unitPriceMillion ||
                lastBiddingData?.unit_price_million ||
                lastBiddingData?.unitPriceMillion ||
                '',

            unit_price_label:
                source?.unit_price_label ||
                source?.unitPriceLabel ||
                source?.meta?.unitPriceLabel ||
                lastBiddingData?.unit_price_label ||
                lastBiddingData?.unitPriceLabel ||
                '',
        };
    };

    // Trường hợp data đã là biddingData chuẩn
    if (
        data?.customer_name ||
        data?.project_value ||
        data?.total_floor ||
        data?.dt_bao_gia_xay_dung
    ) {
        const tableProjectValue = extractProjectValueFromTable();

        return {
            ...data,

            floor_area:
                data.floor_area ||
                data.dt_bao_gia_xay_dung ||
                data.total_floor ||
                '',

            total_floor:
                data.total_floor ||
                data.dt_su_dung ||
                data.floor_area ||
                '',

            num_floors:
                data.num_floors ||
                data.floors ||
                '',

            project_value:
                normalizeProjectValue(
                    tableProjectValue ||
                    data.project_value ||
                    lastBiddingData?.project_value ||
                    ''
                ),

            ...getSegmentFields(data),
        };
    }

    // Trường hợp data là metadata object có biddingData bên trong
    if (data?.biddingData) {
        return normalizeBiddingDataForForm(data.biddingData, tableScope);
    }

    // Trường hợp data là quotationData/pdfData
    const customerData = data?.customerData || {};
    const meta = data?.meta || {};

    const width = data?.width || lastBiddingData?.width || '';
    const length = data?.length || lastBiddingData?.length || '';
    const floors = data?.floors || data?.num_floors || lastBiddingData?.num_floors || '';

    const dtBaoGia =
        meta.dtBaoGiaXayDung ||
        customerData.totalArea ||
        data?.dt_bao_gia_xay_dung ||
        lastBiddingData?.dt_bao_gia_xay_dung ||
        lastBiddingData?.floor_area ||
        '';

    const dtSuDung =
        meta.dtSuDung ||
        data?.dt_su_dung ||
        data?.total_floor ||
        lastBiddingData?.total_floor ||
        dtBaoGia ||
        '';

    const tableProjectValue = extractProjectValueFromTable();

    const projectName =
        customerData.scale ||
        data?.scale ||
        data?.project_name ||
        lastBiddingData?.project_name ||
        [
            width && length ? `${width}x${length}m` : '',
            floors ? `${floors} tầng` : '',
            data?.style || lastBiddingData?.style || '',
        ].filter(Boolean).join(', ');

    return {
        customer_name:
            customerData.name ||
            data?.customer_name ||
            lastBiddingData?.customer_name ||
            '',

        email:
            customerData.email ||
            data?.email ||
            lastBiddingData?.email ||
            DezonChatData.userInfo?.email ||
            '',

        phone:
            customerData.phone ||
            data?.phone ||
            lastBiddingData?.phone ||
            '',

        campus_area:
            data?.campus_area ||
            lastBiddingData?.campus_area ||
            (width && length ? Number(width) * Number(length) : '') ||
            '',

        floor_area:
            data?.floor_area ||
            dtBaoGia ||
            '',

        total_floor:
            data?.total_floor ||
            dtSuDung ||
            '',

        num_floors:
            floors ||
            '',

        project_value:
            normalizeProjectValue(
                tableProjectValue ||
                data?.project_value ||
                data?.totalRaw ||
                data?.estimatedTotal ||
                lastBiddingData?.project_value ||
                ''
            ),

        province:
            customerData.province ||
            data?.province ||
            lastBiddingData?.province ||
            '',

        project_type:
            data?.project_type ||
            customerData.projectType ||
            lastBiddingData?.project_type ||
            '',

        project_name:
            projectName ||
            '',

        scale:
            customerData.scale ||
            data?.scale ||
            lastBiddingData?.scale ||
            '',

        style:
            data?.style ||
            lastBiddingData?.style ||
            '',

        pdf_url:
            data?.pdf_url ||
            lastBiddingData?.pdf_url ||
            '',

        excel_url:
            data?.excel_url ||
            lastBiddingData?.excel_url ||
            '',

        ...getSegmentFields(data),
    };
}

messagesBox.addEventListener('click', function(e) {

    const pageBtn = e.target.closest('.dz-page-btn');
    if (pageBtn) {
        e.preventDefault();
        
        const containerId = pageBtn.getAttribute('data-target');
        const pageNum = pageBtn.getAttribute('data-page');
        
        if (!containerId || !pageNum) return;
        const container = document.getElementById(containerId);
        if (!container) return;

        // 1. Gỡ class 'active' khỏi tất cả các nút trang & Gắn vào nút vừa bấm
        container.querySelectorAll('.dz-page-btn').forEach(btn => btn.classList.remove('active'));
        pageBtn.classList.add('active');

        // 2. Ẩn tất cả các bảng (Tổng quan & Các bảng chi tiết)
        container.querySelectorAll('.dz-page-view').forEach(view => {
            view.style.display = 'none';
            view.classList.remove('active');
        });

        // 3. Hiển thị bảng mục tiêu
        const targetView = container.querySelector('.dz-page-view[data-page="' + pageNum + '"]');
        if (targetView) {
            targetView.style.display = 'table';
            targetView.classList.add('active');
        }
        
        return; // Dừng tại đây, không xử lý các nút khác bên dưới
    }
    const exportBtn = e.target.closest('.dz-export-btn');

    if (exportBtn) {
        e.preventDefault();

        const exportType = exportBtn.dataset.exportType;

        if (exportType === 'summary' || exportType === 'detail-pdf') {
            exportCurrentTablePDF(exportBtn);
            return;
        }

        if (exportType === 'summary-excel' || exportType === 'detail-excel') {
            exportCurrentTableExcel(exportBtn);
            return;
        }
    }

    // ── Gửi mời thầu dưới từng bảng ─────────────────────────────
    const biddingBtn = e.target.closest('.dz-bidding-btn');

    if (biddingBtn) {
        e.preventDefault();

        

        const quotationData = getQuotationDataByButton(biddingBtn);

        const tableWrapper =
            biddingBtn.closest('.bot-content') ||
            biddingBtn.closest('.message-row') ||
            document;

const biddingData = normalizeBiddingDataForForm(quotationData, tableWrapper);
        if (!biddingData) {
            alert('Không tìm thấy dữ liệu báo giá để gửi mời thầu. Vui lòng tạo lại báo giá hoặc xuất file báo giá trước.');
            return;
        }


        openBiddingPage(biddingData);
        return;
    }

    const actionLink = e.target.closest('a[href^="#action:"]');

    if (actionLink) {
        e.preventDefault();

        if (guardChatGenerating('thực hiện yêu cầu mới')) {
            return;
        }

        const action = actionLink.getAttribute('href').replace('#action:', '');

        if (action === 'pdf') {
            inputField.value = 'Xuất PDF toàn bộ khái toán';
            inputField.style.height = 'auto';
            sendMessage();
        } 
        else if (action === 'more_detail') {
            inputField.value = 'Gửi cho tôi một bảng khái toán chi tiết hơn';
            inputField.style.height = 'auto';
            sendMessage(); 
        } 
        else if (action === 'detail') {
            const msgRow = actionLink.closest('.message-row');
            activeQuoteTargetId = msgRow ? msgRow.id : '';

            activeQuoteText = 'Bóc tách chi phí chi tiết từng hạng mục';

            quoteTextEl.textContent = `"${activeQuoteText}"`;
            quoteContainer.style.display = 'block';

            renderQuickReplies([
                'Xem chi tiết Phần thô',
                'Xem chi tiết Hoàn thiện cơ bản',
                'Xem chi tiết Nội thất liền tường',
                'Xem chi tiết Tư vấn QLDA'
            ]);

            inputField.focus();
            scrollToBottom();
        }
        else if (action === 'bidding') {
            const msgRow = actionLink.closest('.message-row');
            const msgId = msgRow ? msgRow.id : null;
            let quotationData = null;

            if (msgId) {
                const msg = currentMessages.find(m => m.id === msgId || m.messageId === msgId);
                quotationData = msg?.metadata?.biddingData || msg?.metadata?.quotationData || msg?.metadata?.pdfData;
            }

            // 3. Chuẩn hóa Data và mở luôn Popup
            const tableWrapper = actionLink.closest('.bot-content') || document;
            const biddingData = normalizeBiddingDataForForm(quotationData, tableWrapper) || getLatestBiddingDataForChip();

            if (!biddingData) {
                alert('Không tìm thấy dữ liệu báo giá để gửi mời thầu. Vui lòng tạo báo giá trước.');
                return;
            }

            // Mở thẳng Popup và truyền thông tin vào Form
            openBiddingPage(biddingData);
        }
    }
});

    inputField.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();

            if (guardChatGenerating('gửi câu hỏi mới')) {
                return;
            }

            if (!sendBtn.disabled) {
                sendMessage();
            }
        }
    });

    // ==========================================
    // TỰ ĐỘNG KHÓA NÚT GỬI NẾU Ô NHẬP TRỐNG
    // ==========================================
    function checkInputState() {
        if (isChatGenerating) {
            sendBtn.disabled = true;
            return;
        }

        if (inputField.value.trim() === '') {
            sendBtn.disabled = true;
        } else {
            sendBtn.disabled = false;
        }
    }
    
    inputField.addEventListener('input', checkInputState);
    checkInputState();

    const newChatBtns = document.querySelectorAll('.btn-new-chat, button[onclick="location.reload()"]');
    newChatBtns.forEach(newChatBtn => {
        newChatBtn.onclick = function (e) {
            e.preventDefault();

            if (guardChatGenerating('tạo cuộc trò chuyện mới')) {
                return;
            }

            sessionStorage.removeItem('current_chat_session');
            localStorage.removeItem('dezon_active_session');
            location.reload();
        };
    });

    let isScrollingToIntro = false;

    document.addEventListener('click', function (e) {
        const arrow = e.target.closest('.welcome-scroll-arrow');
        if (!arrow) return;

        const introSection = document.getElementById('dezon-ai-intro-section');
        const appWrapper = document.getElementById('dezon-app-wrapper');

        if (!introSection || !appWrapper) return;

        isScrollingToIntro = true;
        document.body.classList.add('show-dezon-intro');

        // Dùng requestAnimationFrame để đợi trình duyệt render xong hiển thị HTML, tránh tính toán sai vị trí gây giật
        requestAnimationFrame(() => {
            setTimeout(() => {
                // Dùng scrollIntoView mượt mà và chính xác hơn offsetTop
                introSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

                setTimeout(() => {
                    isScrollingToIntro = false;
                }, 800);
            }, 50);
        });
    });

    const appWrapperForIntro = document.getElementById('dezon-app-wrapper');

    if (appWrapperForIntro) {
        appWrapperForIntro.addEventListener('scroll', function () {
            if (isScrollingToIntro) return;

            // Logic mới mượt mà hơn: Dựa vào native scroll. 
            // Chỉ thêm class để làm mờ đoạn text bottom khi cuộn xuống, và hiện lại khi cuộn lên.
            if (appWrapperForIntro.scrollTop > 50) {
                document.body.classList.add('show-dezon-intro');
            } else {
                document.body.classList.remove('show-dezon-intro');
            }
        });
    }

document.addEventListener('click', function (e) {
    const startBtn = e.target.closest('.dezon-ai-start-btn');
    if (!startBtn) return;

    const appWrapper = document.getElementById('dezon-app-wrapper');
    const input = document.getElementById('user-input');

    if (!appWrapper) return;

    appWrapper.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

    const waitUntilTop = setInterval(() => {
        if (appWrapper.scrollTop <= 5) {
            clearInterval(waitUntilTop);

            requestAnimationFrame(() => {
                document.body.classList.remove('show-dezon-intro');
            });

            if (input) {
                setTimeout(() => input.focus(), 250);
            }
        }
    }, 50);
});

    // ==========================================
    // SIDEBAR MOBILE OPEN/CLOSE
    // ==========================================
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('mobile-sidebar-overlay');
    const openBtn = document.getElementById('open-sidebar-btn');
    const closeBtn = document.getElementById('close-sidebar-btn');

    function openSidebar() {
        sidebar.style.transform = 'translateX(0)';
        overlay.style.display = 'block';
        setTimeout(() => overlay.style.opacity = '1', 10);
        document.body.style.overflow = 'hidden';
    }

    function closeSidebar() {
        sidebar.style.transform = 'translateX(-100%)';
        overlay.style.opacity = '0';
        setTimeout(() => overlay.style.display = 'none', 300);
        document.body.style.overflow = '';
    }

    if (openBtn) openBtn.addEventListener('click', openSidebar);
    if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
    if (overlay) overlay.addEventListener('click', closeSidebar);

    // Mobile touch selection
    document.addEventListener('touchend', function (e) {
        setTimeout(() => {
            const selection = window.getSelection();
            const text = selection.toString().trim();
            const isInsideChat = e.target.closest('#messages-box');

            if (text.length > 0 && isInsideChat) {
                const range = selection.getRangeAt(0);
                const rect = range.getBoundingClientRect();

                const msgRow = selection.anchorNode.parentElement.closest('.message-row');
                if (msgRow) tooltip.dataset.targetId = msgRow.id;

                tooltip.style.display = 'flex';
                tooltip.classList.add('scale-100');

                let topPos = rect.top - tooltip.offsetHeight - 15;
                let leftPos = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2);

                if (leftPos < 10) leftPos = 10;
                if (leftPos + tooltip.offsetWidth > window.innerWidth - 10) {
                    leftPos = window.innerWidth - tooltip.offsetWidth - 10;
                }
                if (topPos < 50) topPos = rect.bottom + 10;

                tooltip.style.top = topPos + 'px';
                tooltip.style.left = leftPos + 'px';
                tooltip.dataset.text = text;
            }
        }, 100);
    });

    // ==========================================
    // LOGIC ĐÓNG/MỞ POPUP MENU USER
    // ==========================================
    const userMenuBtn = document.getElementById('user-menu-btn');
    const userDropdownMenu = document.getElementById('user-dropdown-menu');

    if (userMenuBtn && userDropdownMenu) {
        userMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            
            if (userDropdownMenu.style.display === 'block') {
                userDropdownMenu.style.display = 'none';
            } else {
                userDropdownMenu.style.display = 'block';
                userDropdownMenu.classList.add('anim-fade-in');
            }
        });

        document.addEventListener('click', function(e) {
            if (!userMenuBtn.contains(e.target) && !userDropdownMenu.contains(e.target)) {
                userDropdownMenu.style.display = 'none';
                userDropdownMenu.classList.remove('anim-fade-in');
            }
        });
    }

    const sidebarLoginBtn = document.getElementById('sidebar-login-btn');
if (sidebarLoginBtn) {
    sidebarLoginBtn.addEventListener('click', function(e) {
        e.preventDefault();

        redirectToLoginWithResume('restore_chat', {
            lastCommand: inputField?.value || '',
        });
    });
}

    // ==========================================
    // LOGIC TOOLTIP THUẬT NGỮ
    // ==========================================
    let hideTooltipTimer;

    function openTermTooltip(termEl) {
        const tooltip = document.getElementById('term-tooltip');
        if (!tooltip || !window.DZ_TERMINOLOGY) return;

        clearTimeout(hideTooltipTimer);

        const termName = termEl.getAttribute('data-term');
        const foundItem = window.DZ_TERMINOLOGY.find(item => item.title === termName);

        if (foundItem) {
            tooltip.innerHTML = `<h4 style="font-weight:700;color:#111827;margin-bottom:8px;text-transform:uppercase;font-size:12px;letter-spacing:0.05em;border-bottom:1px solid #e5e7eb;padding-bottom:6px;">${foundItem.title}</h4>` + foundItem.content;
            tooltip.style.display = 'block';
            tooltip.scrollTop = 0; 
            
            const rect = termEl.getBoundingClientRect();
            let topPos = rect.top - tooltip.offsetHeight - 2; 
            let leftPos = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2);
            
            if (topPos < 10) topPos = rect.bottom + 2; 
            if (leftPos < 16) leftPos = 16;
            if (leftPos + tooltip.offsetWidth > window.innerWidth - 16) {
                leftPos = window.innerWidth - tooltip.offsetWidth - 16;
            }
            
            tooltip.style.top = topPos + 'px';
            tooltip.style.left = leftPos + 'px';

            setTimeout(() => tooltip.style.opacity = '1', 10);
        }
    }

    function closeTermTooltip() {
        const tooltip = document.getElementById('term-tooltip');
        if (tooltip) {
            tooltip.style.opacity = '0';
            setTimeout(() => tooltip.style.display = 'none', 200);
        }
    }

    document.addEventListener('mouseover', function(e) {
        const termEl = e.target.closest('.dz-term');
        const isInsideTooltip = e.target.closest('#term-tooltip');

        if (isInsideTooltip) {
            clearTimeout(hideTooltipTimer);
            return;
        }

        if (termEl) {
            openTermTooltip(termEl);
        }
    });

    document.addEventListener('mouseout', function(e) {
        const termEl = e.target.closest('.dz-term');
        const isLeavingTooltip = e.target.closest('#term-tooltip');

        if (termEl || isLeavingTooltip) {
            hideTooltipTimer = setTimeout(() => {
                closeTermTooltip();
            }, 300); 
        }
    });

    document.addEventListener('click', function(e) {
        const termEl = e.target.closest('.dz-term');
        const isInsideTooltip = e.target.closest('#term-tooltip');

        if (termEl) {
            e.preventDefault();
            openTermTooltip(termEl);
        } else if (!isInsideTooltip) {
            closeTermTooltip();
        }
    });

    // ==========================================
    // MODAL: BÁO GIÁ CỦA TÔI
    // ==========================================
    window.openMyFilesModal = async function() {
        const menu = document.getElementById('user-dropdown-menu');
        if (menu) {
            menu.style.display = 'none';
            menu.classList.remove('anim-fade-in');
        }

        const modal = document.getElementById('my-files-modal');
        if (!modal) return;
        modal.style.display = 'flex';

        const listEl = document.getElementById('my-files-list');
        listEl.innerHTML = `
            <div style="text-align:center;padding:40px 0;color:#9ca3af;font-size:13px;">
                <i class="fa-solid fa-circle-notch fa-spin" style="font-size:20px;display:block;margin-bottom:12px;"></i>
                Đang tải danh sách file...
            </div>
        `;

        if (!DezonChatData.isLoggedIn || !DezonChatData.userInfo?.email) {
            listEl.innerHTML = `
                <div style="text-align:center;padding:40px 0;color:#9ca3af;font-size:13px;">
                    <i class="fa-regular fa-circle-xmark" style="font-size:24px;display:block;margin-bottom:12px;"></i>
                    Vui lòng đăng nhập để xem file báo giá.
                </div>
            `;
            return;
        }

        try {
            const res = await fetch(DezonChatData.ajaxUrl + '?action=dezon_history', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    action: 'dezon_history',
                    nonce: DezonChatData.nonce,
                    method: 'GET',
                    path: `files?userId=${encodeURIComponent(DezonChatData.userInfo.email)}&limit=50` 
                })
            });

            if (!res.ok) throw new Error('API lỗi: ' + res.status);
            const data = await res.json();
            const files = data.files || [];

            if (files.length === 0) {
                listEl.innerHTML = `
                    <div style="text-align:center;padding:40px 0;color:#9ca3af;font-size:13px;">
                        <i class="fa-regular fa-folder-open" style="font-size:28px;display:block;margin-bottom:12px;color:#d1d5db;"></i>
                        Chưa có file báo giá nào.<br/>
                        <span style="font-size:12px;">Hãy chat và xuất PDF để lưu tại đây.</span>
                    </div>
                `;
                return;
            }

            const sessionMap = {};
            files.forEach(file => {
                const timeKey = file.createdAt ? file.createdAt.substring(0, 16) : 'no_time';
                const estTotal = file.estimatedTotal || 'no_total';
                const sid = file.sessionId || 'unknown_session';
                const groupKey = `${sid}_${estTotal}_${timeKey}`;

                if (!sessionMap[groupKey]) {
                    sessionMap[groupKey] = { pdf: null, excel: null, createdAt: file.createdAt, estimatedTotal: file.estimatedTotal };
                }
                
                if (file.fileType === 'pdf') sessionMap[groupKey].pdf = file;
                if (file.fileType === 'excel') sessionMap[groupKey].excel = file;
                
                if (file.createdAt > sessionMap[groupKey].createdAt) {
                    sessionMap[groupKey].createdAt = file.createdAt;
                }
            });

            let pairs = Object.values(sessionMap);
            pairs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

            if (pairs.length === 0) {
                listEl.innerHTML = `
                    <div style="text-align:center;padding:40px 0;color:#9ca3af;font-size:13px;">
                        <i class="fa-regular fa-folder-open" style="font-size:28px;display:block;margin-bottom:12px;color:#d1d5db;"></i>
                        Chưa có file báo giá nào.<br/>
                        <span style="font-size:12px;">Hãy chat và xuất PDF để lưu tại đây.</span>
                    </div>
                `;
                return;
            }

            listEl.innerHTML = pairs.map((pair, idx) => {
                const dateStr = pair.createdAt
                    ? new Date(pair.createdAt).toLocaleDateString('vi-VN', {
                        day: '2-digit', month: '2-digit', year: 'numeric',
                        hour: '2-digit', minute: '2-digit'
                      })
                    : '—';
                const total = pair.estimatedTotal || '—';
                const label = `Báo giá #${pairs.length - idx}`;

                const pdfBtn = pair.pdf
                    ? `<a href="${pair.pdf.fileUrl}" target="_blank" rel="noopener noreferrer" class="btn-file-pdf">
                          <i class="fa-regular fa-file-pdf" style="font-size:13px;"></i> PDF
                       </a>`
                    : `<span class="btn-file-disabled">PDF</span>`;

                const excelBtn = pair.excel
                    ? `<a href="${pair.excel.fileUrl}" target="_blank" rel="noopener noreferrer" class="btn-file-excel">
                          <i class="fa-regular fa-file-excel" style="font-size:13px;"></i> Excel
                       </a>`
                    : `<span class="btn-file-disabled">Excel</span>`;

                return `
                    <div class="file-row">
                        <div class="file-icon">
                            <i class="fa-solid fa-file-invoice"></i>
                        </div>
                        <div class="file-info">
                            <div class="name">${label}</div>
                            <div class="date">${dateStr}</div>
                            <div class="total">${total}</div>
                        </div>
                        <div class="file-btns">
                            ${pdfBtn}
                            ${excelBtn}
                        </div>
                    </div>
                `;
            }).join('');

        } catch (err) {
            console.error('[MY FILES] Lỗi fetch:', err);
            listEl.innerHTML = `
                <div style="text-align:center;padding:40px 0;color:#f87171;font-size:13px;">
                    <i class="fa-solid fa-triangle-exclamation" style="font-size:24px;display:block;margin-bottom:12px;"></i>
                    Không tải được danh sách file.<br/>
                    <span style="font-size:12px;color:#9ca3af;">Vui lòng thử lại sau.</span>
                </div>
            `;
        }
    };

    window.closeMyFilesModal = function() {
        const modal = document.getElementById('my-files-modal');
        if (modal) modal.style.display = 'none';
    };

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeMyFilesModal();
    });

    async function loadSidebarBiddings() {
        const section = document.getElementById('sidebar-biddings-section');
        const listEl  = document.getElementById('sidebar-biddings-list');
        if (!section || !listEl) return;

        if (!DezonChatData.isLoggedIn || !DezonChatData.userInfo?.email) {
            section.style.display = 'none';
            return;
        }

        section.style.display = 'block';
        listEl.innerHTML = '<div style="font-size:11px;color:#9ca3af;text-align:center;padding:10px 0;"><i class="fa-solid fa-circle-notch fa-spin"></i> Đang tải...</div>';

        try {
            const res = await fetch(DezonChatData.ajaxUrl + '?action=dezon_history', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    action: 'dezon_history',
                    nonce:  DezonChatData.nonce,
                    method: 'GET',
                    path:   `biddings?userId=${encodeURIComponent(DezonChatData.userInfo.email)}&limit=20`,
                }),
            });

            if (!res.ok) throw new Error('API Error');
            const data     = await res.json();
            const biddings = data.biddings || [];

            if (biddings.length === 0) {
                listEl.innerHTML = '<div style="font-size:11px;color:#9ca3af;text-align:center;padding:10px 0;">Chưa có mời thầu nào.</div>';
                return;
            }

            const statusLabel = {
                pending:  'Đang mời thầu',
                sent:     'Đã gửi',
                accepted: 'Chấp nhận',
                rejected: 'Từ chối',
            };
            const statusColor = {
                pending:  'background:#fefce8;color:#854d0e;',
                sent:     'background:#eff6ff;color:#1d4ed8;',
                accepted: 'background:#f0fdf4;color:#166534;',
                rejected: 'background:#fef2f2;color:#991b1b;',
            };

            listEl.innerHTML = biddings.map(b => {
                const st      = b.status || 'pending';
                const stLabel = statusLabel[st] || st;
                const stColor = statusColor[st] || statusColor.pending;

                // Tên hiển thị: ưu tiên projectName, fallback bidCategory
                const displayName = b.projectName || b.bidCategory || 'Dự án mời thầu';

                // Meta: tỉnh + ngày
                const dateStr = b.createdAt
                    ? new Date(b.createdAt).toLocaleDateString('vi-VN', {
                        day: '2-digit', month: '2-digit', year: 'numeric'
                      })
                    : '';
                const meta = [b.province, dateStr].filter(Boolean).join(' · ');

                const viewBtn = b.wpPermalink
                    ? `<a href="${b.wpPermalink}" target="_blank" rel="noopener noreferrer" class="sidebar-bidding-btn">Xem</a>`
                    : `<span class="sidebar-bidding-btn" style="color:#d1d5db;border-color:#f3f4f6;cursor:default;">Xem</span>`;

                return `
                    <div class="sidebar-bidding-item">
                        <i class="fa-solid fa-building" style="color:#9ca3af;font-size:13px;margin-top:2px;flex-shrink:0;"></i>
                        <div class="sidebar-bidding-info">
                            <div class="sidebar-bidding-name">${displayName}</div>
                            <div class="sidebar-bidding-meta">${meta}</div>
                            <div style="margin-top:3px;">
                                <span style="display:inline-flex;padding:1px 7px;border-radius:10px;font-size:10px;font-weight:500;${stColor}">${stLabel}</span>
                            </div>
                        </div>
                        ${viewBtn}
                    </div>
                `;
            }).join('');

        } catch (err) {
            console.error('[SIDEBAR BIDDINGS]', err);
            listEl.innerHTML = '<div style="font-size:11px;color:#f87171;text-align:center;padding:10px 0;">Lỗi tải dữ liệu.</div>';
        }
    }

    // ==========================================
    // TỰ ĐỘNG TẢI FILE BÁO GIÁ RA SIDEBAR
    // ==========================================
    async function loadSidebarFiles() {
        const section = document.getElementById('sidebar-files-section');
        const listEl = document.getElementById('sidebar-files-list');
        if (!section || !listEl) return;

        // Nếu chưa đăng nhập thì ẩn khu vực này đi
        if (!DezonChatData.isLoggedIn || !DezonChatData.userInfo?.email) {
            section.style.display = 'none';
            return;
        }

        section.style.display = 'block';
        listEl.innerHTML = '<div style="font-size:11px;color:#9ca3af;text-align:center;padding:12px 0;"><i class="fa-solid fa-circle-notch fa-spin"></i> Đang tải...</div>';

        try {
            const res = await fetch(DezonChatData.ajaxUrl + '?action=dezon_history', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    action: 'dezon_history',
                    nonce: DezonChatData.nonce,
                    method: 'GET',
                    path: `files?userId=${encodeURIComponent(DezonChatData.userInfo.email)}&limit=100` // Lấy 10 file mới nhất cho nhẹ
                })
            });

            if (!res.ok) throw new Error('API Error');
            const data = await res.json();
            const files = data.files || [];
            window.dezonQuoteFilesRaw = files;

            if (files.length === 0) {
                listEl.innerHTML = '<div style="font-size:11px;color:#9ca3af;text-align:center;padding:12px 0;">Chưa có báo giá nào.</div>';
                loadSidebarBiddings(); 
                return;
            }

            // Gom nhóm PDF và Excel theo session (Giống hệt logic cũ của bạn)
            const sessionMap = {};
            files.forEach(file => {
                const timeKey = file.createdAt ? file.createdAt.substring(0, 16) : 'no_time';
                const estTotal = file.estimatedTotal || 'no_total';
                const sid = file.sessionId || 'unknown_session';
                const groupKey = `${sid}_${estTotal}_${timeKey}`;

                if (!sessionMap[groupKey]) sessionMap[groupKey] = { pdf: null, excel: null, createdAt: file.createdAt, estimatedTotal: file.estimatedTotal };
                if (file.fileType === 'pdf') sessionMap[groupKey].pdf = file;
                if (file.fileType === 'excel') sessionMap[groupKey].excel = file;
                if (file.createdAt > sessionMap[groupKey].createdAt) sessionMap[groupKey].createdAt = file.createdAt;
            });

            let pairs = Object.values(sessionMap);
            pairs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            window.dezonQuotePairs = pairs;

            listEl.innerHTML = pairs.map((pair, idx) => {
                const total = pair.estimatedTotal || '—';
                
                // CÔNG THỨC SỐ THỨ TỰ GIỐNG Y HỆT MODAL:
                const label = `Báo giá #${pairs.length - idx}`; 
                
                const dateStr = pair.createdAt 
                    ? new Date(pair.createdAt).toLocaleDateString('vi-VN', {
                        day: '2-digit', month: '2-digit', year: 'numeric',
                        hour: '2-digit', minute: '2-digit'
                      }) 
                    : '';

                const pdfBtn = pair.pdf ? `<a href="${pair.pdf.fileUrl}" target="_blank" class="sidebar-file-btn pdf">PDF</a>` : '';
                const excelBtn = pair.excel ? `<a href="${pair.excel.fileUrl}" target="_blank" class="sidebar-file-btn excel">XLS</a>` : '';

                return `
                    <div class="sidebar-file-item">
                        <i class="fa-solid fa-file-invoice" style="color:#9ca3af; font-size: 14px;"></i>
                        <div class="sidebar-file-info">
                            <div class="sidebar-file-name">${label}</div>
                            <div class="sidebar-file-price" style="margin-top:2px; font-size:10px;">
                                <span style="display:block; color:#9ca3af; margin-bottom:2px;">${dateStr}</span>
                                ${total}
                            </div>
                        </div>
                        <div class="sidebar-file-actions">
                            ${pdfBtn}
                            ${excelBtn}
                        </div>
                    </div>
                `;
            }).join('');

            loadSidebarBiddings();

        } catch (err) {
            console.error(err);
            listEl.innerHTML = '<div style="font-size:11px;color:#f87171;text-align:center;padding:12px 0;">Lỗi tải dữ liệu.</div>';
        }
    }
});

/* ═══════════════════════════════════════════════════════════════════════
 * [008 · TƯ VẤN MẪU THIẾT KẾ] Luồng gợi ý ý tưởng/mẫu — TÁCH khỏi khái toán.
 * Card 1: chọn loại không gian + phong cách + ô nhập tự do. Chọn "Nhà phố" ->
 * follow-up mặt tiền (US3); loại khác -> render 3 mẫu (US2). US2/US3 nạp ở đợt
 * sau; ở đây gọi qua typeof-guard nên Card 1 (US1 MVP) độc lập chạy/test được.
 * Tái dùng class .dzqc* của Question Card cho đồng bộ giao diện.
 * ═══════════════════════════════════════════════════════════════════════ */
(function () {
  // ── T004: hằng số dùng chung (đồng bộ enum E3 + style key luồng khái toán) ──
  const DA_SPACES = [
    { t: 'nha-pho', l: 'Nhà phố' }, { t: 'biet-thu', l: 'Biệt thự' },
    { t: 'can-ho', l: 'Căn hộ' }, { t: 'office', l: 'Office' },
  ];
  // Chip gu bám TỒN KHO THẬT của thư viện (đo 2026-07-16 sau khi phân loại lại bằng AI trên
  // 863 dự án): hien_dai 322 · toi_gian 315 · nhiet_doi_xanh 165 · co_dien 40 · indochine 16 ·
  // industrial 5. 4 gu dưới phủ ~98% thư viện. KHÔNG chào Indochine/Industrial vì gần như
  // không có mẫu — chào gu rỗng chỉ đẩy khách vào kết quả "gần đúng".
  // Khách vẫn gõ tự do được ("indochine") → normalizeStyle + thang nới dần vẫn phục vụ.
  const DA_STYLES = [
    { v: 'hien_dai', l: 'Hiện đại (Modern)' }, { v: 'toi_gian', l: 'Tối giản / Minimalist' },
    { v: 'nhiet_doi_xanh', l: 'Nhiệt đới xanh (Tropical)' }, { v: 'co_dien', l: 'Cổ điển / Tân cổ điển' },
  ];

  function daBotRow() {
    const box = document.getElementById('messages-box');
    const row = document.createElement('div'); row.className = 'message-row bot-row anim-fade-in';
    const wrap = document.createElement('div'); wrap.className = 'bot-msg-wrap';
    const content = document.createElement('div'); content.className = 'bot-content';
    wrap.appendChild(content); row.appendChild(wrap); box.appendChild(row);
    return { row, content };
  }
  function daScroll() { const b = document.getElementById('messages-box'); if (b) b.scrollTop = b.scrollHeight; }

  // ── T006: nhận diện ý định "tìm ý tưởng / xem mẫu thiết kế" (mở luồng tư vấn mẫu).
  // Loại (false) các câu hỏi kiến thức thuần và câu BÁO GIÁ/KHÁI TOÁN rõ (có giá/tiền).
  window.dzDetectDesignIdeaIntent = function (text) {
    const t = ' ' + String(text || '').toLowerCase().replace(/\s+/g, ' ') + ' ';
    // 1) Câu hỏi kiến thức ("... là gì", "so sánh", "khác nhau/chỗ nào") -> AI trả lời, KHÔNG mở card.
    if (/l[aà]\s+g[iì]|so\s*s[aá]nh|kh[aá]c\s*(nhau|bi[eệ]t|g[iì]|ch[oỗ])|ngh[iĩ]a\s*l[aà]|gi[aả]i\s*th[ií]ch/.test(t)) return false;
    // 2) Câu BÁO GIÁ/KHÁI TOÁN rõ (giá/tiền/chi phí) -> luồng khái toán, KHÔNG phải tư vấn mẫu.
    if (/b[aá]o\s*gi[aá]|kh[aá]i\s*to[aá]n|d[uự]\s*to[aá]n|chi\s*ph[ií]|bao\s*nhi[eê]u\s*ti[eề]n|gi[aá]\s*x[aâ]y|[đd][ơo]n\s*gi[aá]/.test(t)) return false;
    // 3) Cue tư vấn mẫu / ý tưởng thiết kế.
    return /[yý]\s*t[uưở][ơở]?ng|c[aả]m\s*h[uứ]ng|concept|t[uư]\s*v[aấ]n\s*m[aẫ]u|xem\s*(v[aà]i|th[uử]|m[aẫ]u|h[iì]nh)|m[aẫ]u\s*(thi[eế]t\s*k[eế]|nh[aà]|bi[eệ]t\s*th[uự]|c[aă]n\s*h[oộ]|m[aặ]t\s*ti[eề]n|n[oộ]i\s*th[aấ]t|[oố]ng|n[aà]o)|m[aẫ]u.{0,14}[đd][eẹ]p|d[uự]\s*[aá]n\s*m[aẫ]u|g[oợ]i\s*[yý]\s*(phong\s*c[aá]ch|m[aẫ]u)|tham\s*kh[aả]o|l[aấ]y\s*(c[aả]m\s*h[uứ]ng|[yý]\s*t[uưở]ng)|ph[oò]ng\s*c[aá]ch\s*n[aà]o|ch[oọ]n\s*phong\s*c[aá]ch/.test(t);
  };

  // ── T007: Card 1 — chọn loại không gian + phong cách + ô nhập tự do.
  window.dzStartDesignAdvisor = function (prefillText) {
    const host = daBotRow(); const slot = host.content;
    const spaceBtns = DA_SPACES.map(s => `<button class="da-pick" data-space="${s.t}">${s.l}</button>`).join('');
    const styleBtns = DA_STYLES.map(s => `<button class="da-pick da-style" data-style="${s.v}">${s.l}</button>`).join('');
    slot.innerHTML =
      `<div class="dzqc" style="max-width:380px">
        <h4 style="margin:0;padding:13px 14px;border-bottom:1px solid #f0f0f0;font-size:14.5px">Anh muốn tìm ý tưởng cho loại không gian nào ạ?</h4>
        <div class="dzqc-pick da-spaces">${spaceBtns}</div>
        <div style="padding:2px 14px;font-size:12.5px;color:#8a8f98">Anh thiên về phong cách nào?</div>
        <div class="dzqc-pick da-styles">${styleBtns}</div>
        <div style="padding:8px 14px 14px"><input class="da-free" type="text" placeholder="Hoặc điền nội dung ở đây…" style="width:100%;box-sizing:border-box;border:1px solid #ececec;border-radius:11px;padding:11px;font-size:14px;outline:0"></div>
      </div>`;
    const state = { space: null, style: null };
    const mark = (sel, attr, val) => slot.querySelectorAll(sel).forEach(b => b.classList.toggle('sel', b.dataset[attr] === val));
    slot.querySelectorAll('[data-space]').forEach(b => b.onclick = () => { state.space = b.dataset.space; mark('[data-space]', 'space', state.space); daMaybeProceed(host, state); });
    slot.querySelectorAll('[data-style]').forEach(b => b.onclick = () => { state.style = b.dataset.style; mark('[data-style]', 'style', state.style); daMaybeProceed(host, state); });
    const free = slot.querySelector('.da-free');
    if (free) free.addEventListener('keydown', (e) => { if (e.key === 'Enter' && free.value.trim()) { state.freeText = free.value.trim(); daMaybeProceed(host, state); } });
    daScroll();
  };

  // Chỉ tiến khi có ĐỦ loại không gian + (phong cách hoặc free-text).
  function daMaybeProceed(host, state) {
    if (!state.space || !(state.style || state.freeText)) return;
    host.row.remove();
    const query = { spaceType: state.space, style: state.style || null, freeText: state.freeText || null };
    if (query.spaceType === 'nha-pho' && typeof window.dzDesignNhaPhoFollowup === 'function') {
      window.dzDesignNhaPhoFollowup(query);
    } else if (typeof window.dzRenderDesignResults === 'function') {
      window.dzRenderDesignResults(query);
    } else {
      // MVP US1: US2/US3 chưa nạp -> báo trung thực (không giả vờ có mẫu).
      const ph = daBotRow();
      const styleTxt = (DA_STYLES.find(s => s.v === query.style) || {}).l || query.freeText || '';
      const spaceTxt = (DA_SPACES.find(s => s.t === query.spaceType) || {}).l || '';
      ph.content.innerHTML = `<div class="dzqc-note">Em đã ghi nhận: <b>${spaceTxt}${styleTxt ? ' · ' + styleTxt : ''}</b>. Tính năng gợi ý mẫu từ thư viện Dezon đang được hoàn thiện — em sẽ gửi 3 mẫu phù hợp ngay khi sẵn sàng ạ.</div>`;
      daScroll();
    }
  }

  // ── T017 (US3): Card 2 — follow-up NHÀ PHỐ (mặt tiền + phong cách nhà phố) ──
  const DA_FACADES = [
    { v: 'lt4', l: '< 4m' }, { v: '4_6', l: '4-6m' }, { v: 'gt6', l: '> 6m' },
  ];
  // Riêng NHÀ PHỐ, tồn kho thật (102 dự án đã gán): toi_gian 45 · hien_dai 29 ·
  // nhiet_doi_xanh 25 · co_dien 2 · indochine 1 · industrial 0. 3 gu dưới phủ 97%.
  const DA_NHAPHO_STYLES = [
    { v: 'toi_gian', l: 'Tối giản / Minimalist' }, { v: 'hien_dai', l: 'Hiện đại (Modern)' },
    { v: 'nhiet_doi_xanh', l: 'Nhiệt đới xanh (Tropical)' },
  ];
  const DA_STYLE_LABEL = {
    toi_gian: 'tối giản', hien_dai: 'hiện đại', co_dien: 'cổ điển', indochine: 'indochine',
    industrial: 'industrial', nhiet_doi_xanh: 'nhiệt đới xanh',
  };
  const DA_FACADE_LABEL = { lt4: 'dưới 4m', '4_6': '4-6m', gt6: 'trên 6m' };

  window.dzDesignNhaPhoFollowup = function (query) {
    const q = query || { spaceType: 'nha-pho' };
    const host = daBotRow(); const slot = host.content;
    const fBtns = DA_FACADES.map(f => `<button class="da-pick" data-facade="${f.v}">${f.l}</button>`).join('');
    const sBtns = DA_NHAPHO_STYLES.map(s => `<button class="da-pick da-style2" data-style="${s.v}">${s.l}</button>`).join('');
    slot.innerHTML =
      `<div class="dzqc" style="max-width:380px">
        <div style="padding:11px 14px 4px"><span style="display:inline-block;background:#eef2ff;color:#3730a3;font-size:12px;padding:2px 9px;border-radius:20px">Nhà phố — đã chọn</span></div>
        <div style="padding:2px 14px;font-size:12.5px;color:#8a8f98">Mặt tiền khoảng bao nhiêu mét?</div>
        <div class="dzqc-pick da-facades">${fBtns}</div>
        <div style="padding:2px 14px;font-size:12.5px;color:#8a8f98">Phong cách anh thích cho nhà phố?</div>
        <div class="dzqc-pick da-styles2">${sBtns}</div>
        <div class="dzqc-note" style="padding:8px 14px 14px">Sau khi chọn, em gửi 3 mẫu mặt tiền + concept nội thất tương ứng từ thư viện dự án Dezon.</div>
      </div>`;
    const state = { facadeBand: q.facadeBand || null, style: q.style || null };
    const mark = (sel, attr, val) => slot.querySelectorAll(sel).forEach(b => b.classList.toggle('sel', b.dataset[attr] === val));
    slot.querySelectorAll('[data-facade]').forEach(b => b.onclick = () => { state.facadeBand = b.dataset.facade; mark('[data-facade]', 'facade', state.facadeBand); daNhaPhoProceed(host, q, state); });
    slot.querySelectorAll('[data-style]').forEach(b => b.onclick = () => { state.style = b.dataset.style; mark('[data-style]', 'style', state.style); daNhaPhoProceed(host, q, state); });
    daScroll();
  };

  function daNhaPhoProceed(host, q, state) {
    if (!state.facadeBand || !state.style) return;
    host.row.remove();
    window.dzRenderDesignResults({ spaceType: 'nha-pho', facadeBand: state.facadeBand, style: state.style });
  }

  // ── T022 (US2): Card 3 — fetch + render 3 mẫu thật + 4 nút ──
  const DA_API = 'https://api-chat.dezon.vn';

  window.dzRenderDesignResults = async function (query) {
    const q = query || {};
    const host = daBotRow(); const slot = host.content;
    slot.innerHTML = '<div class="dzqc-note">Đang tìm mẫu phù hợp từ thư viện Dezon…</div>'; daScroll();
    let data = null;
    try {
      const p = new URLSearchParams();
      if (q.spaceType) p.set('spaceType', q.spaceType);
      if (q.facadeBand) p.set('facadeBand', q.facadeBand);
      if (q.style) p.set('style', q.style);
      if (q.excludeSlugs && q.excludeSlugs.length) p.set('exclude', q.excludeSlugs.join(','));
      p.set('limit', '3');
      const r = await fetch(DA_API + '/api/design/samples?' + p.toString());
      data = await r.json();
    } catch (e) { data = null; }

    const samples = (data && data.ok && Array.isArray(data.samples)) ? data.samples : [];
    const styleTxt = DA_STYLE_LABEL[q.style] || '';
    const spaceTxt = ({ 'nha-pho': 'nhà phố', 'biet-thu': 'biệt thự', 'can-ho': 'căn hộ', office: 'office' })[q.spaceType] || 'công trình';
    const facadeTxt = q.facadeBand ? (DA_FACADE_LABEL[q.facadeBand] + ' ') : '';

    if (!samples.length) {
      slot.innerHTML =
        `<div class="dzqc" style="max-width:380px"><div class="dzqc-note" style="padding:14px">Hiện thư viện chưa có mẫu ${spaceTxt} ${facadeTxt}${styleTxt} khớp tiêu chí. Anh thử đổi phong cách hoặc mặt tiền để em tìm lại nhé.</div>
        <div class="dzqc-cta"><button class="da-again">Đổi tiêu chí khác</button></div></div>`;
      const again = slot.querySelector('.da-again'); if (again) again.onclick = () => { host.row.remove(); window.dzStartDesignAdvisor(); };
      daScroll(); return;
    }

    // Nói THẬT mức khớp: BE trả matchLevel theo thang nới dần (exact → facade_unknown →
    // facade_other → style_other). Nhiều dự án chưa có số mặt tiền (chỉ nhập tay được), nên
    // nếu im lặng đưa mẫu "gần đúng" mà vẫn xưng là đúng tiêu chí thì thành nói dối khách.
    const exactN = samples.filter(s => s.matchLevel === 'exact').length;
    const header = (exactN === samples.length)
      ? `Đây là ${samples.length} mẫu thiết kế ${spaceTxt} ${facadeTxt}${styleTxt}, từ thư viện dữ liệu Dezon`
      : `Thư viện Dezon chưa có đủ mẫu ${spaceTxt} khớp trọn tiêu chí ${facadeTxt}${styleTxt}. Em gửi anh ${samples.length} mẫu gần nhất, có ghi rõ điểm lệch ạ:`;

    const cards = samples.map(s => {
      const styleDesc = DA_STYLE_LABEL[s.style] || '';
      let facadeDesc, note = '';
      if (s.facade != null) {
        facadeDesc = 'mặt tiền ' + s.facade + 'm';
        if (s.matchLevel === 'facade_other') note = 'khác nhóm mặt tiền anh chọn';
      } else {
        facadeDesc = 'chưa rõ mặt tiền';
      }
      if (s.matchLevel === 'style_other') note = 'gu khác gu anh chọn';
      const desc = [facadeDesc, styleDesc].filter(Boolean).join(', ');
      const noteHtml = note
        ? `<br><span style="color:#b8791a;font-size:11.5px">⚠ ${note}</span>` : '';
      return `<a class="da-card" href="${s.url}" target="_blank" data-slug="${s.slug}">
        <span class="da-thumb" style="background-image:url('${s.thumb}')"></span>
        <span class="da-meta"><b>${s.code} — ${s.title}</b><br><span style="color:#8a8f98;font-size:12.5px">${desc}</span>${noteHtml}</span></a>`;
    }).join('');

    slot.innerHTML =
      `<div class="dzqc" style="max-width:380px">
        <div class="dzqc-note" style="padding:12px 14px 6px">${header}</div>
        <div class="da-list">${cards}</div>
        <div class="dzqc-cta">
          <button class="da-more">Xem thêm mẫu khác</button>
          <button class="m da-quote">Khái toán chi phí cho gu này</button>
          <button class="da-contact">Gửi liên hệ tư vấn viên</button>
          <button class="da-save">Lưu mẫu này lại</button>
        </div>
      </div>`;

    const shownSlugs = samples.map(s => s.slug);
    // T024: Xem thêm — loại mẫu đã hiển thị (cộng dồn), không lặp.
    slot.querySelector('.da-more').onclick = () => {
      host.row.remove();
      const prev = (q.excludeSlugs || []).concat(shownSlugs);
      window.dzRenderDesignResults(Object.assign({}, q, { excludeSlugs: prev }));
    };
    // T023: Khái toán cho gu này — bắc cầu luồng khái toán, mang loại + phong cách.
    slot.querySelector('.da-quote').onclick = () => {
      const styleWord = DA_STYLE_LABEL[q.style] || '';
      window.__dzQcPrefillText = (spaceTxt + ' ' + styleWord).trim(); // quiz tự điền phong cách
      if (typeof window.dzStartQuestionCard === 'function') window.dzStartQuestionCard(q.spaceType || 'nha-pho');
    };
    // T025: Lưu mẫu — dùng lại favorites nếu có, fallback localStorage (reconcile /yeu-thich/ sau).
    slot.querySelector('.da-save').onclick = (e) => {
      try {
        if (typeof window.dzToggleFavorite === 'function') { shownSlugs.forEach(sl => window.dzToggleFavorite(sl)); }
        else {
          const key = 'dezon_saved_designs';
          const cur = JSON.parse(localStorage.getItem(key) || '[]');
          shownSlugs.forEach(sl => { if (!cur.includes(sl)) cur.push(sl); });
          localStorage.setItem(key, JSON.stringify(cur));
        }
        e.target.textContent = 'Đã lưu ✓'; e.target.disabled = true;
      } catch (err) {}
    };
    // T026: Liên hệ tư vấn viên — prefill tin nhắn liên hệ vào ô chat (reuse lead flow khi gửi).
    slot.querySelector('.da-contact').onclick = () => {
      const inp = document.getElementById('user-input') || document.querySelector('textarea, input[type="text"]');
      const first = samples[0];
      const msg = 'Tôi muốn tư vấn viên liên hệ tư vấn mẫu ' + (first ? first.code + ' (' + spaceTxt + ' ' + styleTxt + ')' : spaceTxt);
      if (inp) { inp.value = msg; inp.focus(); if (inp.dispatchEvent) inp.dispatchEvent(new Event('input', { bubbles: true })); }
    };
    daScroll();
  };

  // ── T029/T030 (US4): Menu năng lực 4 mục ở welcome (THAY DEFAULT_CHIPS) ──
  // Mỗi mục seed 1 câu qua chính pipeline gửi (tự thoát welcome-mode + định tuyến):
  // mục 1 → dzDetectBuildIntent → picker khái toán; mục 2 → dzDetectDesignIdeaIntent → advisor;
  // mục 3 → báo giá sản phẩm (BE); mục 4 → gợi ý nhà thầu (BE isSuggestContractor).
  function daSendSeed(text) {
    const inp = document.getElementById('user-input');
    const send = document.getElementById('send-btn');
    if (!inp || !send) return;
    inp.value = text;
    inp.dispatchEvent(new Event('input', { bubbles: true }));
    send.disabled = false;
    send.click();
  }

  window.dzRenderCapabilityMenu = function () {
    const wc = document.getElementById('welcome-chips');
    if (!wc) return;
    wc.innerHTML = '';
    /* deck UxUi 02/09: chỉ mục 1 chạy thật; mục 2-3-4 gắn nhãn "Sắp ra mắt", chữ xám nhạt và
       KHÔNG bấm được (tháo cả seed lẫn sự kiện click, không chỉ đổi màu). Tên mục 3 đổi theo mẫu:
       "Báo giá thiết bị/vật liệu" -> "Tìm và báo giá vật tư nội thất". */
    const ITEMS = [
      { n: 1, l: 'Khái toán chi phí xây nhà', seed: 'Khái toán chi phí xây nhà' },
      { n: 2, l: 'Tư vấn mẫu thiết kế', soon: true },
      { n: 3, l: 'Tìm và báo giá vật tư nội thất', soon: true },
      { n: 4, l: 'Tìm và lựa chọn nhà thầu', soon: true },
    ];
    const box = document.createElement('div');
    box.className = 'dz-capmenu';
    ITEMS.forEach(function (it) {
      const b = document.createElement('button');
      b.className = 'dz-capmenu-item' + (it.soon ? ' is-soon' : ''); b.type = 'button';
      const right = it.soon
        ? '<span class="cs">Sắp ra mắt</span><span class="cn">' + it.n + '</span>'
        : '<span class="cn">' + it.n + '</span>';
      b.innerHTML = '<span class="cl">' + it.l + '</span><span class="cr">' + right + '</span>';
      if (it.soon) {
        b.disabled = true;
        b.setAttribute('aria-disabled', 'true');
      } else {
        b.addEventListener('click', function () { daSendSeed(it.seed); });
      }
      box.appendChild(b);
    });
    wc.appendChild(box);
  };

  if (!document.getElementById('da-style')) {
    const st = document.createElement('style'); st.id = 'da-style';
    st.textContent =
      `.da-pick.sel{border-color:#171717 !important;background:#f4f4f4 !important;font-weight:600}
       .da-list{display:flex;flex-direction:column;gap:8px;padding:6px 14px 10px}
       .da-card{display:flex;align-items:center;gap:11px;padding:9px;border:1px solid #ececec;border-radius:11px;text-decoration:none;color:#171717}
       .da-card:hover{border-color:#d6d6d6;background:#fafafa}
       .da-thumb{width:52px;height:52px;border-radius:9px;background:#f2f3f5 center/cover no-repeat;flex:none}
       .da-meta{font-size:13.5px;line-height:1.35}
       .dz-capmenu{display:grid;grid-template-columns:1fr;gap:8px;max-width:420px;width:100%}
       /* Desktop: 2 cột — 4 mục thành lưới 2x2, khớp bề ngang khung chat (950px). */
       @media (min-width:768px){.dz-capmenu{grid-template-columns:1fr 1fr;gap:10px;max-width:860px}}
       .dz-capmenu-item{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 16px;border:1px solid #ececec;border-radius:12px;background:#fff;cursor:pointer;font-size:14.5px;color:#171717;text-align:left;transition:.12s;font-family:inherit}
       .dz-capmenu-item:hover{border-color:#171717;background:#fafafa}
       .dz-capmenu-item .cn{color:#b8b8b8;font-variant-numeric:tabular-nums;font-size:13px}
       .dz-capmenu-item .cr{display:inline-flex;align-items:center;gap:8px;flex:none}
       /* Mục chưa mở: xám nhạt, không hover, không con trỏ bàn tay. */
       .dz-capmenu-item.is-soon{color:#a8a8a8;cursor:default;background:#fff}
       .dz-capmenu-item.is-soon:hover{border-color:#ececec;background:#fff}
       .dz-capmenu-item .cs{font-size:11.5px;line-height:1.6;color:#9a9a9a;border:1px solid #e8e8e8;border-radius:999px;padding:1px 9px;white-space:nowrap}`;
    document.head.appendChild(st);
  }
})();

/* ═══════════════════════════════════════════════════════════════════════
 * [QUESTION CARD] Wizard nhập liệu khái toán — v3 (mọi loại công trình).
 * Tông màu monochrome bám UI Dezon (đen/xám/trắng, font Inter). Quiz chỉ thu
 * thập -> ráp câu -> gửi vào luồng chat gốc (OpenAI tính).
 * ═══════════════════════════════════════════════════════════════════════ */
(function () {
  const QC_API = 'https://api-chat.dezon.vn';

  // Nhận diện loại công trình từ câu của khách (dùng cho trigger).
  window.dzDetectProjectType = function (text) {
    const t = (text || '').toLowerCase();
    if (/nh[aà]\s*ph[oố]/.test(t)) return 'nha-pho';
    if (/bi[eệ]t\s*th[uự]/.test(t)) return 'biet-thu';
    if (/c[aă]n\s*h[oộ]/.test(t)) return 'can-ho';
    if (/office|v[aă]n\s*ph[oò]ng/.test(t)) return 'office';
    if (/f\s*&?\s*b|nh[aà]\s*h[aà]ng|caf[eé]|qu[aá]n\s*[aă]n/.test(t)) return 'f-b';
    if (/kh[aá]ch\s*s[aạ]n|hotel/.test(t)) return 'hotel';
    return null;
  };

  // Ý định khái toán/xây dựng/báo giá từ câu tự nhập (kể cả khi chưa nêu loại công trình).
  // Mở rộng nhiều cách nói, NHƯNG chặn câu hỏi kiến thức ("... là gì", "so sánh", "giải thích")
  // để những câu đó vẫn do AI trả lời, không bị ép vào quiz.
  window.dzDetectBuildIntent = function (text) {
    const t = (text || '').toLowerCase();
    // 1) Câu hỏi kiến thức / hỏi-đáp -> KHÔNG mở quiz.
    if (/l[aà]\s+g[iì]|ngh[iĩ]a\s*l[aà]|gi[aả]i\s*th[ií]ch|so\s*s[aá]nh|kh[aá]c\s*(nhau|bi[eệ]t|g[iì])|t[aạ]i\s*sao|c[oó]\s*ngh[iĩ]a/.test(t)) return false;
    // 2) Ý định lập báo giá / khái toán / xây dựng.
    return /kh[aá]i\s*to[aá]n|d[uự]\s*to[aá]n|d[uự]\s*tr[uù]|[uư][oớ]c\s*t[ií]nh|mu[oố]n\s*x[aâ]y|x[aâ]y\s*nh[aà]|x[aâ]y\s*d[uự]ng|l[aà]m\s*nh[aà]|s[uử]a\s*nh[aà]|c[aả]i\s*t[aạ]o|thi\s*c[oô]ng|x[aâ]y\s*bi[eệ]t\s*th[uự]|x[aâ]y\s*c[aă]n\s*h[oộ]|ch[ií]\s*ph[ií]\s*x[aâ]y|(gi[aá]|chi\s*ph[ií])\s*x[aâ]y|t[ií]nh\s*gi[aá]\s*x[aâ]y|(cho|xin|l[aậ]p|c[aầ]n|mu[oố]n|g[uử]i|nh[aậ]n|l[aấ]y)\s+[\wàáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơớờởỡợùúủũụưứừửữựỳýỷỹỵđ\s]{0,12}?b[aá]o\s*gi[aá]|b[aá]o\s*gi[aá]\s+(cho|gi[uú]p|d[uù]m|nh[aà]|bi[eệ]t|c[aă]n|d[uự]\s*[aá]n|c[oô]ng\s*tr[iì]nh|thi\s*c[oô]ng)/.test(t);
  };

  if (!document.getElementById('dzqc-style')) {
    const st = document.createElement('style');
    st.id = 'dzqc-style';
    // Palette bám UI Dezon: nền trắng, chữ #171717, bề mặt #f4f4f4, accent ĐEN (nút đen của theme).
    st.textContent = `
      .dzqc{border:1px solid #ececec;border-radius:16px;background:#fff;overflow:hidden;box-shadow:0 6px 22px rgba(20,20,30,.06);max-width:360px;font-family:inherit;color:#171717}
      .dzqc *{font-family:inherit}
      .dzqc-head{display:flex;align-items:center;gap:8px;padding:11px 14px;border-bottom:1px solid #f0f0f0;font-size:12.5px;color:#8a8f98}
      .dzqc-head .n{border:0;background:transparent;color:#8a8f98;width:34px;height:34px;border-radius:9px;cursor:pointer;font-size:20px;line-height:1;display:inline-flex;align-items:center;justify-content:center}
      .dzqc-head .n:hover{background:#f2f3f5;color:#171717}
      .dzqc-head .n:disabled{opacity:.3;cursor:default}
      .dzqc-head .prog{font-variant-numeric:tabular-nums}.dzqc-head .sp{flex:1}
      .dzqc-body{padding:14px 14px 6px}
      .dzqc-title{font-size:15px;font-weight:600;margin:0 0 12px}
      .dzqc-opt{display:flex;align-items:center;gap:11px;padding:11px;border:1px solid #ececec;border-radius:11px;margin-bottom:7px;cursor:pointer;transition:.12s;background:#fff}
      .dzqc-opt:hover{border-color:#d6d6d6;background:#fafafa}
      .dzqc-opt.sel{border-color:#171717;background:#f4f4f4}
      .dzqc-opt .i{width:21px;height:21px;border-radius:50%;border:1px solid #e2e2e2;flex:none;display:grid;place-items:center;font-size:11.5px;color:#8a8f98}
      .dzqc-opt.sel .i{background:#171717;border-color:#171717;color:#fff}.dzqc-opt .l{font-size:14px}
      .dzqc-opt.cst .i{border-style:dashed}.dzqc-opt.cst input{flex:1;border:0;outline:0;font-size:16px;background:transparent}
      .dzqc-foot{display:flex;align-items:center;gap:9px;padding:9px 14px 14px}
      .dzqc-foot .err{color:#ef4444;font-size:12.5px;margin-right:auto}
      .dzqc-skip{margin-right:auto;background:transparent;border:0;color:#8a8f98;font-size:13px;cursor:pointer;text-decoration:underline}
      .dzqc-btn{border:0;border-radius:10px;padding:8px 15px;font-size:13.5px;font-weight:600;cursor:pointer}
      .dzqc-btn.g{background:#f1f1f1;color:#444}.dzqc-btn.p{background:#171717;color:#fff}.dzqc-btn:disabled{opacity:.45;cursor:default}
      .dzqc-cfm h4{margin:0;padding:13px 14px;border-bottom:1px solid #f0f0f0;font-size:14.5px}
      .dzqc-row{display:flex;align-items:center;gap:9px;padding:10px 14px;border-bottom:1px solid #f4f4f4;font-size:13.5px}
      .dzqc-row:last-of-type{border-bottom:0}.dzqc-row .k{color:#8a8f98;width:42%}.dzqc-row .v{flex:1;font-weight:500}
      .dzqc-row .v.e{color:#c0c0c0;font-weight:400;font-style:italic}.dzqc-row .ed{border:0;background:transparent;color:#171717;cursor:pointer;font-size:12.5px;text-decoration:underline}
      .dzqc-cta{display:flex;flex-direction:column;gap:7px;padding:12px 14px}
      .dzqc-cta button{width:100%;text-align:left;padding:12px;border-radius:11px;border:1px solid #ececec;background:#fff;font-size:13.5px;cursor:pointer;color:#171717}
      .dzqc-cta button.m{border-color:#171717;background:#171717;color:#fff;font-weight:600}
      .dzqc-note{font-size:12px;color:#8a8f98;padding:8px 2px}
      .dzqc-foot .err.warn{color:#d97706}
      .dzqc-pick{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:14px}
      .dzqc-pick button{padding:12px 10px;border:1px solid #ececec;border-radius:11px;background:#fff;font-size:14px;cursor:pointer;color:#171717;text-align:center}
      .dzqc-pick button:hover{border-color:#171717;background:#fafafa}
      @media(max-width:480px){
        .dzqc{max-width:100%}
        .dzqc-head .n{width:40px;height:40px;font-size:24px}
        .dzqc-opt{padding:13px 12px}
        .dzqc-btn{padding:10px 18px;font-size:15px}
      }`;
    document.head.appendChild(st);
  }

  const FIELD_LABELS = { dienTichDat:'Diện tích', soTang:'Quy mô', khoangLui:'Khoảng lùi', ham:'Tầng hầm', phongCach:'Phong cách', nganSach:'Ngân sách', mucDauTu:'Mức đầu tư' };

  function botRow() {
    const box = document.getElementById('messages-box');
    const row = document.createElement('div'); row.className = 'message-row bot-row anim-fade-in';
    const wrap = document.createElement('div'); wrap.className = 'bot-msg-wrap';
    const content = document.createElement('div'); content.className = 'bot-content';
    wrap.appendChild(content); row.appendChild(wrap); box.appendChild(row);
    return { row, content };
  }
  function scroll() { const b = document.getElementById('messages-box'); if (b) b.scrollTop = b.scrollHeight; }

  // ── Helpers dùng chung (parse số/kích thước/tầng) ──
  const _num = (v) => { if (typeof v === 'number') return Number.isFinite(v) ? v : 0; const s = String(v ?? '').replace(/[^\d.,]/g, '').replace(/\./g, '').replace(/,/g, '.'); const n = Number(s); return Number.isFinite(n) ? n : 0; };
  const _parseDim = (s) => { const m = String(s || '').toLowerCase().replace(/\s/g, '').replace('×', 'x').match(/(-?\d+(?:[.,]\d+)?)x(-?\d+(?:[.,]\d+)?)/); if (m) return [parseFloat(m[1].replace(',', '.')), parseFloat(m[2].replace(',', '.'))]; const n = _num(s); return [n, 0]; };
  const _snum = (v) => { const m = String(v ?? '').replace(',', '.').match(/-?\d+(?:\.\d+)?/); return m ? parseFloat(m[0]) : NaN; };
  const _parseFloors = (v) => { if (typeof v === 'number' && v > 0) return v; const s = String(v ?? '').toLowerCase(); const a = Number(s); if (Number.isFinite(a) && a > 0) return a; const lau = (s.match(/(\d+)\s*(?:lầu|lau)/) || [])[1]; const tang = (s.match(/(\d+)\s*(?:tầng|tang)/) || [])[1]; if (lau) return Number(lau) + (/(trệt|tret)/.test(s) ? 1 : 0); if (tang) return Number(tang); return 0; };

  const PROJECT_TYPES = [
    { t: 'nha-pho', l: 'Nhà phố' }, { t: 'biet-thu', l: 'Biệt thự' },
    { t: 'can-ho', l: 'Căn hộ' }, { t: 'office', l: 'Office' },
    { t: 'f-b', l: 'F&B' }, { t: 'hotel', l: 'Khách sạn' },
  ];

  // #R: Lưu tiến độ wizard (resume khi khách tắt tab rồi quay lại). IIFE này không thấy
  // biến sessionId nội bộ -> đọc session đang active trực tiếp từ storage cho khớp phiên chat.
  function qcSid() { try { return sessionStorage.getItem('current_chat_session') || localStorage.getItem('dezon_active_session') || 'default'; } catch (e) { return 'default'; } }
  function qcKey() { return 'dezon_qc_state_' + qcSid(); }
  function qcSave(projectType, idx, answers, qNum) { try { localStorage.setItem(qcKey(), JSON.stringify({ projectType, idx, answers, qNum, ts: Date.now() })); } catch (e) {} }
  function qcClear() { try { localStorage.removeItem(qcKey()); } catch (e) {} }
  function qcLoad() { try { return JSON.parse(localStorage.getItem(qcKey()) || 'null'); } catch (e) { return null; } }

  // #P: Tự trích đáp án quiz TỪ TIN NHẮN của khách (vd "nhà phố 5x20 có hầm hiện đại")
  // -> quiz bỏ qua câu đã có, chỉ hỏi câu còn thiếu. Chỉ nhận pattern RÕ RÀNG (không rõ -> để trống, hỏi lại).
  function dzParseAnswersFromText(raw, isHouse) {
    const t = ' ' + String(raw || '').toLowerCase().replace(/×/g, 'x').replace(/\s+/g, ' ') + ' ';
    const a = {};
    // Diện tích: ưu tiên WxL (5x20), rồi "diện tích/đất/sàn N m2"
    const dim = t.match(/(\d+(?:[.,]\d+)?)\s*x\s*(\d+(?:[.,]\d+)?)/);
    if (dim) a.dienTichDat = dim[1].replace(',', '.') + 'x' + dim[2].replace(',', '.');
    else {
      const area = (t.match(/(?:di[eệ]n\s*t[ií]ch|đ[aấ]t|s[aà]n)\D{0,8}(\d{2,5})\s*m\s*2?/) || t.match(/\b(\d{2,5})\s*m2\b/) || [])[1];
      if (area) a.dienTichDat = isHouse ? (area + 'm2') : area;
    }
    // Số tầng (chỉ nhà phố/biệt thự)
    if (isHouse) {
      const tret = /tr[eệ]t/.test(t);
      const lau = (t.match(/(\d+)\s*l[aầ]u/) || [])[1];
      const tang = (t.match(/(\d+)\s*t[aầ]ng/) || [])[1];
      if (lau) { const f = Number(lau) + 1; a.soTang = (f >= 1 && f <= 5) ? f : ('1 trệt ' + lau + ' lầu'); }
      else if (tang) { const f = Number(tang); a.soTang = (f >= 1 && f <= 5) ? f : (tang + ' tầng'); }
      else if (tret) a.soTang = 1;
    }
    // Hầm — CHỈ prefill khi khách nói RÕ số/loại. "có hầm" mơ hồ (không rõ mấy hầm)
    // -> KHÔNG prefill để quiz vẫn hỏi "Có hầm hay bán hầm không?" cho khách tự chọn số tầng hầm.
    if (/2\s*h[aầ]m|hai\s*h[aầ]m/.test(t)) a.ham = '2_ham';
    else if (/b[aá]n\s*h[aầ]m/.test(t)) a.ham = 'ban_ham';
    else if (/kh[oô]ng\s*(?:c[oó]\s*)?h[aầ]m|kh[oô]ng\s*t[aầ]ng\s*h[aầ]m/.test(t)) a.ham = 'khong';
    else if (/1\s*h[aầ]m|m[oộ]t\s*h[aầ]m/.test(t)) a.ham = '1_ham';
    // Khoảng lùi
    const luiT = (t.match(/l[uù]i\s*tr[uướ][ơớ]?c\s*(\d+(?:[.,]\d+)?)/) || [])[1];
    const luiS = (t.match(/l[uù]i\s*sau\s*(\d+(?:[.,]\d+)?)/) || [])[1];
    if (/kh[oô]ng\s*(?:c[oó]\s*)?(?:kho[aả]ng\s*)?l[uù]i/.test(t)) a.khoangLui = 'khong';
    else if (luiT || luiS || /c[oó]\s*(?:kho[aả]ng\s*)?l[uù]i|kho[aả]ng\s*l[uù]i/.test(t)) {
      a.khoangLui = 'co';
      if (luiT) a.luiTruoc = Number(luiT.replace(',', '.'));
      if (luiS) a.luiSau = Number(luiS.replace(',', '.'));
    }
    // Phong cách
    if (/hi[eệ]n\s*đ[aạ]i/.test(t)) a.phongCach = 'hien_dai';
    else if (/t[oố]i\s*gi[aả]n/.test(t)) a.phongCach = 'toi_gian';
    else if (/t[aâ]n\s*c[oổ]\s*đi[eể]n/.test(t)) a.phongCach = 'tan_co_dien';
    else if (/indochine|đ[oô]ng\s*d[uươ]ng/.test(t)) a.phongCach = 'indochine';
    // Ngân sách
    if (/(d[uư][oớ]i|nh[oỏ]\s*h[oơ]n)\s*2\s*t[yỷ]/.test(t)) a.nganSach = 'lt2';
    else if (/(tr[eê]n|h[oơ]n)\s*10\s*t[yỷ]/.test(t)) a.nganSach = 'gt10';
    else { const b = (t.match(/(\d+(?:[.,]\d+)?)\s*t[yỷ]/) || [])[1]; if (b) { const n = Number(b.replace(',', '.')); a.nganSach = n < 2 ? 'lt2' : n <= 4 ? '2_4' : n <= 6 ? '4_6' : n <= 10 ? '6_10' : 'gt10'; } }
    // Mức đầu tư
    if (/ti[eế]t\s*ki[eệ]m/.test(t)) a.mucDauTu = 'tiet_kiem';
    else if (/ph[oổ]\s*th[oô]ng/.test(t)) a.mucDauTu = 'pho_thong';
    else if (/trung\s*c[aấ]p/.test(t)) a.mucDauTu = 'trung_cap';
    else if (/si[eê]u\s*cao\s*c[aấ]p|cao\s*c[aấ]p/.test(t)) a.mucDauTu = 'sieu_cao_cap';
    return a;
  }

  // #1: khách nêu ý định nhưng chưa rõ loại công trình -> cho chọn loại rồi vào quiz.
  window.dzStartQuestionCardPicker = function () {
    const host = botRow(); const slot = host.content;
    slot.innerHTML = `<div class="dzqc"><h4 style="margin:0;padding:13px 14px;border-bottom:1px solid #f0f0f0;font-size:14.5px">Anh/chị muốn khái toán loại công trình nào ạ?</h4><div class="dzqc-pick">${PROJECT_TYPES.map(p => `<button data-t="${p.t}">${p.l}</button>`).join('')}</div></div>`;
    slot.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { host.row.remove(); window.dzStartQuestionCard(b.dataset.t); });
    scroll();
  };

  window.dzStartQuestionCard = async function (projectType, resumeState, prefillText) {
    let CFG, STEPS = [], answers = {}, idx = 0, editReturn = false, warnAck = null;
    const host = botRow(); const slot = host.content;
    slot.innerHTML = '<div class="dzqc-note">Đang tải bộ câu hỏi…</div>'; scroll();
    try { CFG = (await (await fetch(QC_API + '/api/question-cards/' + projectType)).json()).config; }
    catch (e) { slot.innerHTML = '<div class="dzqc-note">Không tải được bộ câu hỏi.</div>'; return; }
    if (!CFG) { slot.innerHTML = '<div class="dzqc-note">Chưa có bộ câu hỏi cho loại này.</div>'; return; }

    // #2: câu giới thiệu hiển thị như một dòng bot riêng phía TRÊN card.
    if (CFG.intro) { const ir = botRow(); ir.content.innerHTML = `<div style="font-size:14px;line-height:1.55">${CFG.intro}</div>`; if (host.row.parentNode) host.row.parentNode.insertBefore(ir.row, host.row); }

    const isPreset = (q, v) => (q.options || []).some(o => String(o.value) === String(v));
    const totalMain = () => CFG.questions.length;
    const isSubStep = (i) => i >= 0 && i < STEPS.length && !CFG.questions.some(q => q.id === STEPS[i].q.id);
    function buildSteps() {
      STEPS = [];
      for (const q of CFG.questions) {
        STEPS.push({ q });
        if (q.conditional && answers[q.id] === q.conditional.whenValue)
          for (const sub of q.conditional.subQuestions) STEPS.push({ q: sub });
      }
    }
    function labelOf(qid, val) {
      const q = CFG.questions.find(x => x.id === qid) || CFG.questions.flatMap(x => x.conditional ? x.conditional.subQuestions : []).find(x => x.id === qid);
      const o = q && (q.options || []).find(o => String(o.value) === String(val));
      return o ? o.label : (val == null ? '' : String(val));
    }

    // #10: Validation Message Specification (đầy đủ theo đặc tả 2026-07-05).
    // Error (đỏ) chặn Next; Warning (vàng ⚠️) hiển thị rồi cho Next. Chỉ áp cho input tự nhập.
    function validateStep(q) {
      const raw = answers[q.id];
      const custom = raw !== undefined && raw !== '' && !isPreset(q, raw);
      if (!custom) return null;
      const E = (msg) => ({ type: 'error', msg });
      const W = (msg) => ({ type: 'warn', msg });

      if (q.id === 'dienTichDat') {
        // Chặn số âm ở BẤT KỲ vị trí nào (vd "dài 20 rộng -10") — _snum chỉ bắt số đầu
        // nên bỏ sót dấu trừ ở giá trị sau. Kiểm trên chuỗi thô như bước 'soTang'.
        if (/-\s*\d/.test(String(raw))) return E('Kích thước không hợp lệ. Anh/chị vui lòng nhập số dương (> 0 m).');
        if (/[x×]/.test(String(raw))) {
          const [w, l] = _parseDim(raw);
          if (w === 0) return E('Chiều rộng phải lớn hơn 0 m. Anh/chị vui lòng nhập lại.');
          if (w < 0) return E('Chiều rộng không hợp lệ. Anh/chị vui lòng nhập giá trị lớn hơn 0 m.');
          if (l === 0) return E('Chiều dài phải lớn hơn 0 m. Anh/chị vui lòng nhập lại.');
          if (l < 0) return E('Chiều dài không hợp lệ. Anh/chị vui lòng nhập giá trị lớn hơn 0 m.');
          if (w > 100) return W('⚠️ Chiều rộng khá lớn. Anh/chị có thể kiểm tra lại nếu cần.');
          if (l > 300) return W('⚠️ Chiều dài khá lớn. Anh/chị có thể kiểm tra lại nếu cần.');
          if (w * l > 10000) return W('⚠️ Diện tích đất khá lớn (>10.000 m²). Anh/chị có thể kiểm tra lại nếu cần.');
        } else {
          const a = _snum(raw);
          if (a === 0) return E('Diện tích đất phải lớn hơn 0 m². Anh/chị vui lòng nhập lại.');
          if (a < 0) return E('Diện tích đất không hợp lệ. Anh/chị vui lòng nhập giá trị lớn hơn 0 m².');
          if (a > 10000) return W('⚠️ Diện tích đất khá lớn (>10.000 m²). Anh/chị có thể kiểm tra lại nếu cần.');
        }
      }
      if (q.id === 'soTang') {
        const f = _parseFloors(raw);
        if (/-\s*\d/.test(String(raw))) return E('Quy mô công trình không hợp lệ. Anh/chị vui lòng nhập lại.');
        if (!(f > 0)) return E('Quy mô công trình phải có ít nhất 1 tầng.');
        if (f > 10) return W('⚠️ Công trình có quy mô lớn (>10 tầng). Anh/chị có thể kiểm tra lại nếu cần.');
      }
      if (q.id === 'ham') {
        const s = _snum(raw);
        if (Number.isFinite(s)) {
          if (s < 0) return W('⚠️ Số tầng hầm không hợp lệ. Anh/chị có thể kiểm tra lại nếu cần.');
          if (s > 5) return W('⚠️ Số tầng hầm khá lớn. Anh/chị có thể kiểm tra lại nếu cần.');
        }
      }
      if (q.id === 'luiTruoc' || q.id === 'luiSau') {
        const s = _snum(raw);
        if (s < 0) return W('⚠️ Chưa xác định được khoảng lùi, em sẽ tạm bỏ qua.');
        if (s > 50) return W('⚠️ Khoảng lùi khá lớn. Anh/chị có thể kiểm tra lại nếu cần.');
      }
      if (q.id === 'nganSach') {
        const s = _snum(raw);
        if (!(s > 0)) return W('⚠️ Chưa xác định được ngân sách, em sẽ tạm bỏ qua.');
        if (s > 100) return W('⚠️ Ngân sách khá lớn. Anh/chị có thể kiểm tra lại nếu cần.');
      }
      if (q.id === 'mucDauTu') return W('⚠️ Chưa xác định được mức đầu tư, em sẽ tạm dùng giá trị mặc định.');
      if (q.id === 'phongCach') return W('⚠️ Chưa xác định được phong cách, em sẽ tạm dùng giá trị mặc định.');
      return null;
    }
    function showErr(msg, warn) { const e = slot.querySelector('[data-err]'); if (e) { e.textContent = msg || ''; e.classList.toggle('warn', !!warn); } }

    // #5: khi đang sửa 1 field từ màn xác nhận -> lưu xong quay thẳng về xác nhận
    // (không duyệt lại các câu sau), trừ khi mở ra câu phụ (khoảng lùi) thì đi hết câu phụ.
    function advance() {
      buildSteps();
      const next = idx + 1;
      if (editReturn && !isSubStep(next)) { editReturn = false; renderConfirm(); scroll(); return; }
      // #P: khi đi tới, bỏ qua các câu đã có sẵn (prefill); khi đang sửa từ Xác nhận thì đi tuần tự.
      idx = editReturn ? next : nextUnansweredFrom(next);
      render(); scroll();
    }

    function render() {
      // #R: chốt tiến độ mỗi lần render (kể cả màn xác nhận) để resume đúng chỗ.
      const _mn = (idx < STEPS.length && STEPS[idx]) ? CFG.questions.findIndex(x => x.id === STEPS[idx].q.id) : -1;
      qcSave(projectType, idx, answers, idx >= STEPS.length ? 'xác nhận' : (_mn >= 0 ? (_mn + 1) : '↳'));
      if (idx >= STEPS.length) return renderConfirm();
      const { q } = STEPS[idx]; const cur = answers[q.id];
      const mainNo = CFG.questions.findIndex(x => x.id === q.id);
      const prog = mainNo >= 0 ? (mainNo + 1) + '/' + totalMain() : '↳';
      const nextLabel = editReturn ? 'Lưu' : 'Tiếp';
      const opts = (q.options || []).map((o, i) => `<div class="dzqc-opt ${String(cur) === String(o.value) ? 'sel' : ''}" data-v="${o.value}"><span class="i">${i + 1}</span><span class="l">${o.label}</span></div>`).join('');
      const custom = q.allowCustom ? `<div class="dzqc-opt cst ${cur && !isPreset(q, cur) ? 'sel' : ''}"><span class="i">✎</span><input type="text" inputmode="text" placeholder="${q.customPlaceholder || 'Nhập câu trả lời của anh/chị'}" value="${cur && !isPreset(q, cur) ? String(cur).replace(/"/g, '&quot;') : ''}"></div>` : '';
      slot.innerHTML = `<div class="dzqc"><div class="dzqc-head"><button class="n" data-a="prev" ${idx === 0 ? 'disabled' : ''}>‹</button><button class="n" data-a="next">›</button><span class="prog">${prog}</span><span class="sp"></span>${q.required ? '' : '<button class="n" data-a="skip" title="Bỏ qua">⤼</button>'}</div><div class="dzqc-body"><p class="dzqc-title">${q.title}</p>${q.id === 'nganSach' ? '<p style="font-size:12.5px;color:#8a8f98;margin:-6px 0 11px;line-height:1.45">💡 Có ngân sách giúp em báo giá sát hơn và tự gợi ý phân khúc phù hợp ạ.</p>' : ''}${opts}${custom}</div><div class="dzqc-foot">${q.required ? '' : '<button class="dzqc-skip" data-a="skip">Bỏ qua</button>'}<div class="err" data-err></div><button class="dzqc-btn g" data-a="prev" ${idx === 0 ? 'disabled' : ''}>Trước</button><button class="dzqc-btn p" data-a="next">${nextLabel}</button></div></div>`;
      slot.querySelectorAll('.dzqc-opt:not(.cst)').forEach(el => el.onclick = () => { answers[q.id] = el.dataset.v; warnAck = null; showErr(''); advance(); });
      const ci = slot.querySelector('.dzqc-opt.cst input');
      if (ci) { ci.oninput = () => { answers[q.id] = ci.value.trim(); warnAck = null; showErr(''); qcSave(projectType, idx, answers, (mainNo >= 0 ? (mainNo + 1) : '↳')); }; ci.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); act('next', q); } }; }
      slot.querySelectorAll('[data-a]').forEach(b => b.onclick = () => act(b.dataset.a, q));
      scroll();
    }
    function act(a, q) {
      if (a === 'prev') { if (idx > 0) { idx--; editReturn = false; showErr(''); render(); } return; }
      if (a === 'skip') { delete answers[q.id]; warnAck = null; showErr(''); advance(); return; }
      if (a === 'next') {
        if (q.required && (answers[q.id] === undefined || answers[q.id] === '')) { showErr('Vui lòng chọn một đáp án.'); return; }
        const verr = validateStep(q);
        if (verr && verr.type === 'error') { showErr(verr.msg); return; }
        if (verr && verr.type === 'warn' && warnAck !== q.id) { showErr(verr.msg, true); warnAck = q.id; return; }
        warnAck = null; showErr(''); advance();
      }
    }
    function renderConfirm() {
      const rows = CFG.questions.map(q => {
        const qid = q.id;
        const has = answers[qid] !== undefined && answers[qid] !== '';
        let v = has ? labelOf(qid, answers[qid]) : 'Chưa cung cấp';
        if (qid === 'khoangLui' && answers[qid] === 'co') v = 'Trước ' + (answers.luiTruoc != null ? labelOf('luiTruoc', answers.luiTruoc) : '-') + ' · Sau ' + (answers.luiSau != null ? labelOf('luiSau', answers.luiSau) : '-');
        return `<div class="dzqc-row"><span class="k">${FIELD_LABELS[qid] || q.title.replace('?', '')}</span><span class="v ${has ? '' : 'e'}">${v}</span><button class="ed" data-ed="${qid}">Sửa</button></div>`;
      }).join('');
      slot.innerHTML = `<div class="dzqc dzqc-cfm"><h4>Xác nhận thông tin — ${CFG.projectLabel}</h4>${rows}<div class="dzqc-cta"><button class="m" data-c="now">Tính ngay → xem bảng khái toán</button><button data-c="more">Cung cấp thêm thông tin để báo giá chính xác hơn</button></div></div>`;
      slot.querySelectorAll('[data-ed]').forEach(b => b.onclick = () => { const i = STEPS.findIndex(s => s.q.id === b.dataset.ed); editReturn = true; idx = i >= 0 ? i : 0; render(); scroll(); });
      slot.querySelector('[data-c="now"]').onclick = submitToChat;
      slot.querySelector('[data-c="more"]').onclick = () => { editReturn = false; const i = STEPS.findIndex(s => !s.q.required && (answers[s.q.id] === undefined || answers[s.q.id] === '')); idx = i >= 0 ? i : 0; render(); scroll(); };
      scroll();
    }

    function buildMessage(seg, segCode) {
      const p = ['Tôi muốn khái toán ' + CFG.projectLabel.toLowerCase() + '.'];
      for (const q of CFG.questions) {
        if (q.id === 'nganSach' || q.id === 'mucDauTu') continue;
        if (q.id === 'khoangLui') {
          if (answers.khoangLui === 'co') {
            const a = _num(answers.luiTruoc), b = _num(answers.luiSau);
            p.push('Khoảng lùi trước ' + labelOf('luiTruoc', answers.luiTruoc) + ', lùi sau ' + labelOf('luiSau', answers.luiSau) + ' (tổng khoảng lùi ' + (a + b) + 'm).');
          } else if (answers.khoangLui === 'khong') p.push('Không có khoảng lùi.');
          continue;
        }
        if (q.id === 'phongCach') {
          // #4: phong cách mặc định "Hiện đại" nếu khách bỏ qua.
          const pc = (answers.phongCach !== undefined && answers.phongCach !== '') ? answers.phongCach : 'hien_dai';
          p.push('Phong cách ' + labelOf('phongCach', pc) + '.');
          continue;
        }
        if (answers[q.id] !== undefined && answers[q.id] !== '') {
          const lbl = FIELD_LABELS[q.id] || q.title.replace('?', '');
          p.push(lbl + ' ' + labelOf(q.id, answers[q.id]) + '.');
        }
      }
      // #14: gửi phân khúc CHỐT kèm mã để AI narrate đúng, không tự đổi theo ngân sách.
      if (seg) p.push('Phân khúc ' + seg + (segCode ? ' (mã ' + segCode + ')' : '') + '.');
      else if (answers.mucDauTu) p.push('Mức đầu tư ' + labelOf('mucDauTu', answers.mucDauTu) + '.');
      else if (answers.nganSach) p.push('Ngân sách ' + labelOf('nganSach', answers.nganSach) + '.');
      return p.join(' ');
    }
    async function submitToChat() {
      let seg = null, segCode = null;
      window.__dzQcNote = null; // #N: ghi chú khi ngân sách ↔ mức đầu tư lệch nhau.
      if (answers.nganSach || answers.mucDauTu) {
        try {
          const r = await fetch(QC_API + '/api/question-cards/resolve-segment', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers }) });
          const j = await r.json(); seg = j.segmentName || null; segCode = j.segmentCode || null;
          window.__dzQcNote = j.note || null;
        } catch (e) {}
      }
      // #3: phân khúc mặc định là Phổ thông (C3) khi không xác định được từ ngân sách/mức đầu tư.
      if (!seg) { seg = 'Phổ thông'; segCode = 'C3'; }
      const msg = buildMessage(seg, segCode);
      const inp = document.getElementById('user-input');
      const send = document.getElementById('send-btn');
      if (!inp || !send) return;
      qcClear(); // #R: nộp xong -> xoá tiến độ để lần sau không hỏi "tiếp tục" nữa.
      host.row.remove(); // #7: gỡ card đi, để luồng chat gốc tự hiện typing indicator (không kẹt "đang gửi…")
      window.__dzQcBypass = true;
      inp.value = msg;
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      send.disabled = false;
      send.click();
      setTimeout(() => { window.__dzQcBypass = false; }, 150);
    }

    // #P: tìm câu CHƯA trả lời tiếp theo (để bỏ qua câu đã điền sẵn từ tin nhắn).
    function nextUnansweredFrom(i) {
      for (let k = i; k < STEPS.length; k++) {
        const id = STEPS[k].q.id;
        if (answers[id] === undefined || answers[id] === '') return k;
      }
      return STEPS.length;
    }

    buildSteps();
    if (resumeState && resumeState.answers && typeof resumeState.answers === 'object') {
      // #R: khôi phục tiến độ nếu khách chọn "Tiếp tục".
      answers = resumeState.answers;
      buildSteps(); // answers ảnh hưởng câu phụ (vd khoảng lùi) -> dựng lại STEPS
      const wantIdx = parseInt(resumeState.idx, 10);
      idx = Number.isFinite(wantIdx) ? Math.min(Math.max(0, wantIdx), STEPS.length) : 0;
    } else {
      // #P: tự điền từ tin nhắn khách -> bỏ qua câu đã có, chỉ hỏi câu còn thiếu.
      const _pf = prefillText || window.__dzQcPrefillText || '';
      window.__dzQcPrefillText = null;
      if (_pf) {
        try {
          const isHouse = CFG.questions.some(q => q.id === 'soTang');
          const parsed = dzParseAnswersFromText(_pf, isHouse);
          for (const k in parsed) if (parsed[k] !== undefined && parsed[k] !== '') answers[k] = parsed[k];
          buildSteps(); // khoảng lùi='co' có thể phát sinh câu phụ
        } catch (e) {}
      }
      idx = nextUnansweredFrom(0);
    }
    render();
  };

  // #R: khi khách quay lại mà đang nhập dở -> hỏi Tiếp tục / Làm lại (đặc tả mục 6).
  window.dzMaybeResumeQC = function () {
    try {
      if (document.getElementById('dzqc-resume')) return;      // đã hiển thị rồi
      if (document.querySelector('.dzqc')) return;             // đang có wizard chạy
      const st = qcLoad();
      if (!st || !st.projectType || !st.answers || !Object.keys(st.answers).length) return;
      const host = botRow(); const slot = host.content;
      const atConfirm = (st.qNum === 'xác nhận' || st.qNum == null);
      const where = atConfirm ? 'ở bước xác nhận thông tin' : ('từ câu hỏi số ' + st.qNum);
      slot.innerHTML = '<div class="dzqc" id="dzqc-resume"><div class="dzqc-body"><p class="dzqc-title">Anh/chị đang nhập dở thông tin khái toán.</p><p style="font-size:14px;color:#555;margin:0 0 4px">Anh/chị muốn tiếp tục ' + where + ' hay làm lại từ đầu?</p></div><div class="dzqc-foot"><span class="sp" style="flex:1"></span><button class="dzqc-btn g" data-r="restart">Làm lại</button><button class="dzqc-btn p" data-r="resume">Tiếp tục</button></div></div>';
      slot.querySelector('[data-r="resume"]').onclick = function () { host.row.remove(); window.dzStartQuestionCard(st.projectType, st); };
      slot.querySelector('[data-r="restart"]').onclick = function () { qcClear(); host.row.remove(); window.dzStartQuestionCard(st.projectType); };
      scroll();
    } catch (e) {}
  };
})();
