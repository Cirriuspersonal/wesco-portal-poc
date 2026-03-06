// =============================================================================
// WESCO Customer Portal POC — Agentforce AI Agent
// Conversational AI chat widget powered by mock data
// =============================================================================

(function() {
  'use strict';

  // ─── Chat Widget HTML ─────────────────────────────────────────────────
  const chatHTML = `
    <div id="af-chat-bubble" class="af-bubble" title="Ask Agentforce">
      <div class="af-bubble-icon">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="white" fill-opacity="0.15"/>
          <path d="M12 4.5c-1.4 0-2.5 1.1-2.5 2.5 0 1.1.7 2 1.7 2.4-.3.2-.7.6-.7 1.1v1c0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5v-1c0-.5-.4-.9-.7-1.1 1-.4 1.7-1.3 1.7-2.4 0-1.4-1.1-2.5-2.5-2.5z" fill="white"/>
          <circle cx="7.5" cy="15" r="1.5" fill="white" fill-opacity="0.8"/>
          <circle cx="16.5" cy="15" r="1.5" fill="white" fill-opacity="0.8"/>
          <path d="M7.5 16.5C7.5 16.5 9 19.5 12 19.5s4.5-3 4.5-3" stroke="white" stroke-width="1.2" stroke-linecap="round" fill="none"/>
        </svg>
      </div>
      <div class="af-bubble-pulse"></div>
    </div>

    <div id="af-chat-window" class="af-window af-hidden">
      <!-- Header -->
      <div class="af-header">
        <div class="af-header-left">
          <div class="af-agent-avatar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="white" fill-opacity="0.2"/><path d="M12 5c-1.2 0-2 .8-2 2s.8 2 2 2 2-.8 2-2-.8-2-2-2z" fill="white"/><circle cx="8" cy="14" r="1.2" fill="white" opacity="0.8"/><circle cx="16" cy="14" r="1.2" fill="white" opacity="0.8"/><path d="M8 15.5s1.5 2.5 4 2.5 4-2.5 4-2.5" stroke="white" stroke-width="1" stroke-linecap="round" fill="none"/></svg>
          </div>
          <div>
            <div class="af-header-title">Agentforce</div>
            <div class="af-header-subtitle">AI-Powered Assistant</div>
          </div>
        </div>
        <div class="af-header-right">
          <span class="af-status-dot"></span>
          <button class="af-close-btn" onclick="toggleChat()" title="Close">&times;</button>
        </div>
      </div>

      <!-- Messages -->
      <div class="af-messages" id="af-messages">
        <!-- Welcome message inserted by JS -->
      </div>

      <!-- Suggested Questions -->
      <div class="af-suggestions" id="af-suggestions">
        <div class="af-suggestion-label">Try asking:</div>
        <button class="af-suggestion" onclick="askQuestion(this.textContent)">How many open invoices do I have?</button>
        <button class="af-suggestion" onclick="askQuestion(this.textContent)">What's the status of my projects?</button>
        <button class="af-suggestion" onclick="askQuestion(this.textContent)">Any upcoming milestones?</button>
        <button class="af-suggestion" onclick="askQuestion(this.textContent)">Show me the budget summary</button>
      </div>

      <!-- Input -->
      <div class="af-input-area">
        <div class="af-input-wrap">
          <input type="text" id="af-input" class="af-input" placeholder="Ask Agentforce anything..." autocomplete="off">
          <button class="af-send-btn" onclick="sendMessage()" title="Send">
            <i class="fas fa-paper-plane"></i>
          </button>
        </div>
        <div class="af-powered-by">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
          Powered by Salesforce Agentforce
        </div>
      </div>
    </div>
  `;

  // ─── Inject HTML ──────────────────────────────────────────────────────
  const container = document.createElement('div');
  container.id = 'af-container';
  container.innerHTML = chatHTML;
  document.body.appendChild(container);

  // ─── Welcome Message ──────────────────────────────────────────────────
  const messagesEl = document.getElementById('af-messages');
  addBotMessage(`Hi Sarah! 👋 I'm your Agentforce assistant for the National Retail Corp program. I can help you check project status, invoices, milestones, budgets, and more. What would you like to know?`);

  // ─── Event Listeners ──────────────────────────────────────────────────
  document.getElementById('af-input').addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && this.value.trim()) {
      sendMessage();
    }
  });

  // ─── Toggle Chat Window ───────────────────────────────────────────────
  window.toggleChat = function() {
    const win = document.getElementById('af-chat-window');
    const bubble = document.getElementById('af-chat-bubble');
    win.classList.toggle('af-hidden');
    bubble.classList.toggle('af-hidden');

    if (!win.classList.contains('af-hidden')) {
      setTimeout(() => document.getElementById('af-input').focus(), 200);
    }
  };

  document.getElementById('af-chat-bubble').addEventListener('click', toggleChat);

  // ─── Send Message ─────────────────────────────────────────────────────
  window.sendMessage = function() {
    const input = document.getElementById('af-input');
    const text = input.value.trim();
    if (!text) return;

    addUserMessage(text);
    input.value = '';

    // Hide suggestions after first question
    const suggestions = document.getElementById('af-suggestions');
    if (suggestions) suggestions.style.display = 'none';

    // Show typing indicator
    showTyping();

    // Process after delay for realism
    const delay = 800 + Math.random() * 1200;
    setTimeout(() => {
      hideTyping();
      const response = processQuestion(text);
      addBotMessage(response);
    }, delay);
  };

  window.askQuestion = function(text) {
    document.getElementById('af-input').value = text;
    sendMessage();
  };

  // ─── Message Rendering ────────────────────────────────────────────────
  function addUserMessage(text) {
    const msg = document.createElement('div');
    msg.className = 'af-msg af-msg-user';
    msg.innerHTML = `<div class="af-msg-bubble af-user-bubble">${escapeHtml(text)}</div>`;
    messagesEl.appendChild(msg);
    scrollToBottom();
  }

  function addBotMessage(text) {
    const msg = document.createElement('div');
    msg.className = 'af-msg af-msg-bot';
    msg.innerHTML = `
      <div class="af-bot-avatar">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="white" fill-opacity="0.3"/><path d="M12 5.5c-1 0-1.8.8-1.8 1.8s.8 1.8 1.8 1.8 1.8-.8 1.8-1.8-.8-1.8-1.8-1.8z" fill="white"/><circle cx="8.5" cy="13.5" r="1" fill="white" opacity="0.8"/><circle cx="15.5" cy="13.5" r="1" fill="white" opacity="0.8"/><path d="M8.5 15s1.3 2 3.5 2 3.5-2 3.5-2" stroke="white" stroke-width="1" stroke-linecap="round" fill="none"/></svg>
      </div>
      <div class="af-msg-bubble af-bot-bubble">${text}</div>
    `;
    messagesEl.appendChild(msg);
    scrollToBottom();
  }

  function showTyping() {
    const typing = document.createElement('div');
    typing.className = 'af-msg af-msg-bot';
    typing.id = 'af-typing';
    typing.innerHTML = `
      <div class="af-bot-avatar">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="white" fill-opacity="0.3"/><path d="M12 5.5c-1 0-1.8.8-1.8 1.8s.8 1.8 1.8 1.8 1.8-.8 1.8-1.8-.8-1.8-1.8-1.8z" fill="white"/><circle cx="8.5" cy="13.5" r="1" fill="white" opacity="0.8"/><circle cx="15.5" cy="13.5" r="1" fill="white" opacity="0.8"/></svg>
      </div>
      <div class="af-msg-bubble af-bot-bubble af-typing-bubble">
        <span class="af-dot"></span><span class="af-dot"></span><span class="af-dot"></span>
      </div>
    `;
    messagesEl.appendChild(typing);
    scrollToBottom();
  }

  function hideTyping() {
    const typing = document.getElementById('af-typing');
    if (typing) typing.remove();
  }

  function scrollToBottom() {
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // ─── Question Processing (NLP-lite) ───────────────────────────────────
  function processQuestion(text) {
    const q = text.toLowerCase().trim();

    // ── Invoices ──────────────────────────────────────────────────────
    if (match(q, ['invoice', 'invoices', 'billing', 'payment'])) {
      if (match(q, ['overdue', 'late', 'past due'])) {
        const overdue = WESCO_DATA.invoices.filter(i => i.status === 'Overdue');
        if (overdue.length === 0) return "Great news — you have <strong>no overdue invoices</strong> at this time! ✅";
        let resp = `You have <strong>${overdue.length} overdue invoice${overdue.length > 1 ? 's' : ''}</strong>:\n\n`;
        overdue.forEach(inv => {
          resp += `<div class="af-data-row">📄 <strong>${inv.id}</strong> — ${formatCurrency(inv.amount)}<br><span class="af-meta">${inv.description} • Due ${formatDate(inv.due)}</span></div>`;
        });
        resp += `\nI'd recommend reaching out to your PM to resolve this.`;
        return resp;
      }

      if (match(q, ['open', 'pending', 'outstanding', 'unpaid', 'how many'])) {
        const pending = WESCO_DATA.invoices.filter(i => i.status === 'Pending');
        const overdue = WESCO_DATA.invoices.filter(i => i.status === 'Overdue');
        const total = pending.length + overdue.length;
        const totalAmt = [...pending, ...overdue].reduce((s, i) => s + i.amount, 0);

        let resp = `You have <strong>${total} open invoice${total > 1 ? 's' : ''}</strong> totaling <strong>${formatCurrency(totalAmt)}</strong>:\n\n`;
        [...pending, ...overdue].forEach(inv => {
          const statusClass = inv.status === 'Overdue' ? 'af-tag-red' : 'af-tag-amber';
          resp += `<div class="af-data-row">📄 <strong>${inv.id}</strong> — ${formatCurrency(inv.amount)} <span class="${statusClass}">${inv.status}</span><br><span class="af-meta">${inv.description} • Due ${formatDate(inv.due)}</span></div>`;
        });
        return resp;
      }

      // General invoice question
      const paid = WESCO_DATA.invoices.filter(i => i.status === 'Paid');
      const pending = WESCO_DATA.invoices.filter(i => i.status === 'Pending');
      const overdue = WESCO_DATA.invoices.filter(i => i.status === 'Overdue');
      return `Here's your invoice summary:\n\n` +
        `<div class="af-data-row">✅ <strong>${paid.length} Paid</strong> — ${formatCurrency(paid.reduce((s,i) => s+i.amount, 0))}</div>` +
        `<div class="af-data-row">⏳ <strong>${pending.length} Pending</strong> — ${formatCurrency(pending.reduce((s,i) => s+i.amount, 0))}</div>` +
        `<div class="af-data-row">🔴 <strong>${overdue.length} Overdue</strong> — ${formatCurrency(overdue.reduce((s,i) => s+i.amount, 0))}</div>` +
        `\nWould you like details on any specific invoice?`;
    }

    // ── PM / Contact (check BEFORE general project match) ────────────
    if (match(q, ['project manager', 'pm', 'contact', 'who is', 'manager'])) {
      const pms = {};
      WESCO_DATA.operations.forEach(op => {
        if (!pms[op.pm]) pms[op.pm] = [];
        pms[op.pm].push(op.region);
      });

      let resp = `Your project managers for the National Retail Corp program:\n\n`;
      Object.entries(pms).forEach(([pm, regions]) => {
        resp += `<div class="af-data-row">👤 <strong>${pm}</strong><br><span class="af-meta">Managing: ${regions.join(', ')}</span></div>`;
      });
      resp += `\nYou can message them directly from the <a href="communications.html" style="color:#004684;font-weight:600;">Communications Hub</a>.`;
      return resp;
    }

    // ── Projects / Operations Status ──────────────────────────────────
    if (match(q, ['project', 'projects', 'operation', 'operations', 'status'])) {
      if (match(q, ['complete', 'done', 'finished'])) {
        const complete = WESCO_DATA.operations.filter(o => o.status === 'Complete');
        if (complete.length === 0) return "No projects have been marked complete yet. The closest is <strong>Mid-Atlantic</strong> at 88%.";
        let resp = `<strong>${complete.length} project${complete.length > 1 ? 's' : ''} completed</strong>:\n\n`;
        complete.forEach(op => {
          resp += `<div class="af-data-row">✅ <strong>${op.name}</strong><br><span class="af-meta">${op.region} • ${op.siteCount} sites • ${formatCurrency(op.budget)}</span></div>`;
        });
        return resp;
      }

      const inProgress = WESCO_DATA.operations.filter(o => o.status === 'In Progress');
      const planning = WESCO_DATA.operations.filter(o => o.status === 'Planning');
      const complete = WESCO_DATA.operations.filter(o => o.status === 'Complete');

      let resp = `Here's your program status across <strong>${WESCO_DATA.operations.length} operations</strong>:\n\n`;
      resp += `<div class="af-data-row">🔵 <strong>${inProgress.length} In Progress</strong></div>`;
      inProgress.forEach(op => {
        resp += `<div class="af-data-row af-indent">${op.region} — ${op.percentComplete}% complete (${op.completedSites}/${op.siteCount} sites)</div>`;
      });
      resp += `<div class="af-data-row">🟡 <strong>${planning.length} Planning</strong></div>`;
      planning.forEach(op => {
        resp += `<div class="af-data-row af-indent">${op.region} — Starts ${formatDate(op.startDate)}</div>`;
      });
      resp += `<div class="af-data-row">✅ <strong>${complete.length} Complete</strong></div>`;
      return resp;
    }

    // ── Work Orders ───────────────────────────────────────────────────
    if (match(q, ['work order', 'work orders', 'wo', 'w.o'])) {
      const open = WESCO_DATA.workOrders.filter(w => w.status === 'Open');
      const inProgress = WESCO_DATA.workOrders.filter(w => w.status === 'In Progress');
      const complete = WESCO_DATA.workOrders.filter(w => w.status === 'Complete');

      let resp = `You have <strong>${WESCO_DATA.workOrders.length} total work orders</strong>:\n\n`;
      resp += `<div class="af-data-row">🔵 <strong>${inProgress.length} In Progress</strong></div>`;
      resp += `<div class="af-data-row">📋 <strong>${open.length} Open</strong> (not yet started)</div>`;
      resp += `<div class="af-data-row">✅ <strong>${complete.length} Complete</strong></div>`;

      const highPriority = WESCO_DATA.workOrders.filter(w => w.priority === 'High' && w.status !== 'Complete');
      if (highPriority.length > 0) {
        resp += `\n⚠️ <strong>${highPriority.length} high-priority WOs</strong> need attention:`;
        highPriority.slice(0, 3).forEach(wo => {
          resp += `<div class="af-data-row af-indent"><strong>${wo.id}</strong> — ${wo.title.substring(0, 50)}... <br><span class="af-meta">Due ${formatDate(wo.due)}</span></div>`;
        });
      }
      return resp;
    }

    // ── Milestones ────────────────────────────────────────────────────
    if (match(q, ['milestone', 'milestones', 'upcoming', 'deadlines', 'due soon'])) {
      const upcoming = WESCO_DATA.milestones
        .filter(m => m.status === 'Upcoming' || m.status === 'In Progress')
        .sort((a, b) => new Date(a.date) - new Date(b.date));

      let resp = `You have <strong>${upcoming.length} upcoming milestones</strong>:\n\n`;
      upcoming.slice(0, 6).forEach(ms => {
        const op = getOperationById(ms.operationId);
        const icon = ms.status === 'In Progress' ? '🔵' : '📅';
        resp += `<div class="af-data-row">${icon} <strong>${ms.name}</strong><br><span class="af-meta">${op ? op.region : ''} • ${formatDate(ms.date)} • ${ms.status}</span></div>`;
      });

      if (upcoming.length > 6) {
        resp += `\n<span class="af-meta">...and ${upcoming.length - 6} more. View all on the <a href="schedule.html" style="color:#004684;font-weight:600;">Schedule page</a>.</span>`;
      }
      return resp;
    }

    // ── Budget / Financials ───────────────────────────────────────────
    if (match(q, ['budget', 'spend', 'spending', 'financial', 'cost', 'money'])) {
      const totalBudget = WESCO_DATA.operations.reduce((s, o) => s + o.budget, 0);
      const totalIncurred = WESCO_DATA.operations.reduce((s, o) => s + o.incurred, 0);
      const totalEncumbered = WESCO_DATA.operations.reduce((s, o) => s + o.encumbered, 0);
      const remaining = totalBudget - totalIncurred - totalEncumbered;
      const pctUsed = Math.round((totalIncurred / totalBudget) * 100);

      let resp = `Here's your program budget summary:\n\n`;
      resp += `<div class="af-data-row">💰 <strong>Total Budget:</strong> ${formatCurrency(totalBudget)}</div>`;
      resp += `<div class="af-data-row">📊 <strong>Incurred:</strong> ${formatCurrency(totalIncurred)} (${pctUsed}%)</div>`;
      resp += `<div class="af-data-row">🔒 <strong>Encumbered:</strong> ${formatCurrency(totalEncumbered)}</div>`;
      resp += `<div class="af-data-row">💵 <strong>Remaining:</strong> ${formatCurrency(remaining)}</div>`;
      resp += `\n<div class="af-progress-mini"><div class="af-progress-fill" style="width:${pctUsed}%"></div></div>`;
      resp += `<span class="af-meta">${pctUsed}% of total budget utilized</span>`;

      // Flag any over-budget operations
      const overBudget = WESCO_DATA.operations.filter(o => o.incurred > o.budget * 0.9 && o.status !== 'Complete');
      if (overBudget.length > 0) {
        resp += `\n\n⚠️ <strong>${overBudget.length} operation${overBudget.length > 1 ? 's' : ''} at 90%+ budget utilization</strong> — may need attention.`;
      }
      return resp;
    }

    // ── Sites / Installation ─────────────────────────────────────────
    if (match(q, ['site', 'sites', 'install', 'installed', 'installation', 'fixture', 'fixtures'])) {
      const totalSites = WESCO_DATA.operations.reduce((s, o) => s + o.siteCount, 0);
      const completedSites = WESCO_DATA.operations.reduce((s, o) => s + o.completedSites, 0);
      const totalExpected = WESCO_DATA.operations.reduce((s, o) => s + o.totalExpectedQty, 0);
      const totalInstalled = WESCO_DATA.operations.reduce((s, o) => s + o.totalInstalledQty, 0);
      const sitePct = Math.round(completedSites / totalSites * 100);
      const fixturePct = Math.round(totalInstalled / totalExpected * 100);

      let resp = `Here's your installation progress:\n\n`;
      resp += `<div class="af-data-row">🏢 <strong>Sites:</strong> ${completedSites} / ${totalSites} complete (${sitePct}%)</div>`;
      resp += `<div class="af-progress-mini"><div class="af-progress-fill af-green" style="width:${sitePct}%"></div></div>`;
      resp += `<div class="af-data-row" style="margin-top:8px">💡 <strong>Fixtures:</strong> ${totalInstalled.toLocaleString()} / ${totalExpected.toLocaleString()} installed (${fixturePct}%)</div>`;
      resp += `<div class="af-progress-mini"><div class="af-progress-fill af-green" style="width:${fixturePct}%"></div></div>`;

      // Best and worst regions
      const sorted = [...WESCO_DATA.operations].sort((a, b) => b.percentComplete - a.percentComplete);
      resp += `\n🏆 <strong>Leading region:</strong> ${sorted[0].region} (${sorted[0].percentComplete}%)`;
      const lowest = sorted.filter(o => o.status !== 'Complete').pop();
      if (lowest) resp += `\n📋 <strong>Needs attention:</strong> ${lowest.region} (${lowest.percentComplete}%)`;
      return resp;
    }

    // ── Documents ────────────────────────────────────────────────────
    if (match(q, ['document', 'documents', 'file', 'files', 'download'])) {
      let resp = `You have <strong>${WESCO_DATA.documents.length} documents</strong> available:\n\n`;
      const categories = {};
      WESCO_DATA.documents.forEach(d => {
        if (!categories[d.category]) categories[d.category] = 0;
        categories[d.category]++;
      });
      Object.entries(categories).forEach(([cat, count]) => {
        resp += `<div class="af-data-row">📁 <strong>${cat}:</strong> ${count} file${count > 1 ? 's' : ''}</div>`;
      });
      resp += `\nYou can download documents from any <a href="project-detail.html" style="color:#004684;font-weight:600;">Project Detail</a> page or the <a href="reports.html" style="color:#004684;font-weight:600;">Reports</a> page.`;
      return resp;
    }

    // ── Energy Savings ───────────────────────────────────────────────
    if (match(q, ['energy', 'savings', 'efficiency', 'reduction'])) {
      return `Based on completed installations, your program is achieving:\n\n` +
        `<div class="af-data-row">⚡ <strong>34% energy reduction</strong> at Houston Store #1 (exceeds 30% target)</div>` +
        `<div class="af-data-row">💡 <strong>3,121 LED fixtures</strong> installed across all regions</div>` +
        `<div class="af-data-row">🌱 <strong>Estimated annual savings:</strong> $1.2M in energy costs</div>` +
        `\nFull energy analysis available on the <a href="reports.html" style="color:#004684;font-weight:600;">Reports</a> page.`;
    }

    // ── Schedule / Timeline ──────────────────────────────────────────
    if (match(q, ['schedule', 'timeline', 'when', 'date', 'dates'])) {
      const ops = WESCO_DATA.operations.filter(o => o.status !== 'Complete');
      let resp = `Here's the schedule for active operations:\n\n`;
      ops.forEach(op => {
        resp += `<div class="af-data-row">📅 <strong>${op.region}</strong> — ${formatDate(op.startDate)} to ${formatDate(op.endDate)}<br><span class="af-meta">${op.percentComplete}% complete • ${op.status}</span></div>`;
      });
      resp += `\nView the full Gantt chart on the <a href="schedule.html" style="color:#004684;font-weight:600;">Schedule</a> page.`;
      return resp;
    }

    // ── Alerts / Issues ──────────────────────────────────────────────
    if (match(q, ['alert', 'alerts', 'issue', 'issues', 'problem', 'concern', 'risk'])) {
      let resp = `Here are the current items needing attention:\n\n`;
      resp += `<div class="af-data-row">🔴 <strong>Overdue Invoice:</strong> INV-2026-0046 — $125,000 (Mid-Atlantic)</div>`;
      resp += `<div class="af-data-row">⚠️ <strong>Material Delay:</strong> Midwest High Bay fixtures — 6-8 week lead time</div>`;
      resp += `<div class="af-data-row">📋 <strong>High-Priority WOs:</strong> ${WESCO_DATA.workOrders.filter(w => w.priority === 'High' && w.status !== 'Complete').length} requiring action</div>`;
      resp += `\nWould you like more details on any of these?`;
      return resp;
    }

    // ── Greetings ────────────────────────────────────────────────────
    if (match(q, ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'howdy'])) {
      return `Hello Sarah! 👋 How can I help you today? I can look up project status, invoices, milestones, budgets, work orders, and more.`;
    }

    // ── Thanks ───────────────────────────────────────────────────────
    if (match(q, ['thank', 'thanks', 'great', 'perfect', 'awesome', 'appreciate'])) {
      return `You're welcome! 😊 Is there anything else I can help you with?`;
    }

    // ── Help ─────────────────────────────────────────────────────────
    if (match(q, ['help', 'what can you', 'capabilities', 'what do you'])) {
      return `I can help you with:\n\n` +
        `<div class="af-data-row">📄 <strong>Invoices</strong> — Open, pending, overdue, payment status</div>` +
        `<div class="af-data-row">📊 <strong>Projects</strong> — Status, progress, completion rates</div>` +
        `<div class="af-data-row">🔧 <strong>Work Orders</strong> — Open, in progress, high priority</div>` +
        `<div class="af-data-row">📅 <strong>Milestones</strong> — Upcoming deadlines and dates</div>` +
        `<div class="af-data-row">💰 <strong>Budget</strong> — Spend tracking, variances, forecasts</div>` +
        `<div class="af-data-row">🏢 <strong>Sites</strong> — Installation progress, fixture counts</div>` +
        `<div class="af-data-row">👤 <strong>Contacts</strong> — Project managers, team info</div>` +
        `<div class="af-data-row">⚡ <strong>Energy</strong> — Savings analysis, efficiency metrics</div>` +
        `\nJust ask naturally — I'll find the answer!`;
    }

    // ── Fallback ─────────────────────────────────────────────────────
    return `I'm not sure I understand that question. Here are some things I can help with:\n\n` +
      `• "How many open invoices do I have?"\n` +
      `• "What's the status of my projects?"\n` +
      `• "Show me the budget summary"\n` +
      `• "Any upcoming milestones?"\n` +
      `• "How many work orders are open?"\n` +
      `• "Who is my project manager?"\n\n` +
      `Try rephrasing, or type <strong>"help"</strong> for a full list of topics.`;
  }

  // ─── Utility ──────────────────────────────────────────────────────────
  function match(text, keywords) {
    return keywords.some(kw => text.includes(kw));
  }

  function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount);
  }

  function formatDate(dateStr) {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

})();
