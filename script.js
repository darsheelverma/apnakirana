(function () {
      const STORAGE_KEY = 'apna_kirana_v1';

      const CATEGORIES = [
        'Staples', 'Dairy', 'Oils & Spices', 'Snacks', 'Beverages', 'Personal Care', 'Household'
      ];
      const UNITS = ['pkt', 'kg', 'g', 'L', 'ml', 'pcs', 'box'];

      const DICT = {
        en: {
          today: 'Today', stock: 'Stock', sales: 'Sales', udhar: 'Udhar',
          todaysSales: "Today's Sales", pendingUdhar: 'Total Udhar Pending',
          newSale: 'New Sale', checkStock: 'Check Stock', udharBook: 'Udhar Book',
          smartTitle: 'Smart Helper', smartSub: 'Speak, type, or scan a notebook page',
          speak: 'Tap to Speak', listening: 'Listening… Tap to stop', scanPhoto: 'Scan Bill',
          smartPlaceholder: 'e.g. Sold 2 oil to Ramesh on udhar', go: 'Go',
          needsAttention: 'Needs Attention Today', allClear: 'Everything looks calm today.',
          restock: '+5 Restock', clearOne: 'Mark Cleared', remind: 'Remind',
          lowStock: 'Low Stock', expiringSoon: 'Expiring Soon', expired: 'Expired', all: 'All',
          addItem: '+ Add Item', editItem: 'Edit Item', searchItems: 'Search items…',
          moreDetails: '+ Expiry, category & alert level', hideDetails: '− Hide extra details',
          save: 'Save', cancel: 'Cancel', delete: 'Delete',
          itemName: 'Item Name', price: 'Price (₹)', qty: 'Stock Quantity',
          category: 'Category', unit: 'Unit', lowLevel: 'Low-Stock Alert At', expiryDate: 'Expiry Date (Optional)',
          completeSale: 'Complete Sale', todaysRegister: "Today's Sales", undo: 'Undo',
          cash: 'Cash', upi: 'UPI', selectCustomer: 'Select customer…', newCustomerOpt: '+ Add new customer',
          newCustomerName: 'Customer name',
          addCustomer: '+ Customer', sortBalance: 'Highest Udhar', sortOverdue: 'Longest Overdue',
          daysPending: 'days pending', todayLabel: 'Today', settled: 'Settled',
          recordPayment: 'Quick Payment Received', customAmount: 'Other ₹ amount', gotPayment: 'Save Payment',
          addUdhar: '+ Add Udhar', draftReminder: 'Draft Reminder', recentActivity: 'Recent History',
          gentle: 'Gentle', friendly: 'Friendly', firm: 'Firm',
          copyMsg: 'Copy Message', shareWa: 'Share on WhatsApp',
          settings: 'Shop Settings & Backup', shopName: 'Shop Name', ownerName: 'Owner Name',
          phone: 'Shop Phone', upiId: 'UPI ID (for reminders)', exportBackup: 'Download JSON Backup',
          importBackup: 'Restore Backup', resetSample: 'Reset Sample Data', confirmReset: 'Tap again to confirm reset',
          reviewTitle: 'Review & Confirm', saveAll: 'Save All Changes', addRow: '+ Add Row',
          noSalesToday: 'No sales recorded yet today.',
          noCustomers: 'No credit customers yet.',
          noItems: 'No matching items — add an item or clear search.',
          chips: [
            'Sold 2 oil and 1 atta to Ramesh on udhar',
            'Ramesh ne 500 jama kiye',
            'Added 10 Amul milk expiring 28 Dec'
          ]
        },
        hinglish: {
          today: 'Aaj', stock: 'Maal', sales: 'Bikri', udhar: 'Udhar',
          todaysSales: 'Aaj ki Bikri', pendingUdhar: 'Kul Baki Udhar',
          newSale: 'Nayi Bikri', checkStock: 'Maal Dekho', udharBook: 'Udhar Khata',
          smartTitle: 'Smart Madad', smartSub: 'Bolo, likho ya parchi ki photo lo',
          speak: 'Bolkar Likho', listening: 'Sun raha hoon… Roko', scanPhoto: 'Bill Scan',
          smartPlaceholder: 'Jaise: Ramesh ne 500 jama kiye', go: 'Aage',
          needsAttention: 'Aaj Dhyan Dene Wale Kaam', allClear: 'Aaj sab kuch theek chal raha hai.',
          restock: '+5 Mangwaya', clearOne: 'Hatao', remind: 'Yaad Dilao',
          lowStock: 'Kam Maal', expiringSoon: 'Jaldi Expire', expired: 'Expire Ho Gaya', all: 'Sab',
          addItem: '+ Naya Maal', editItem: 'Maal Badlo', searchItems: 'Maal khojo…',
          moreDetails: '+ Expiry, category aur alert level', hideDetails: '− Extra band karo',
          save: 'Save Karo', cancel: 'Radd', delete: 'Hatao',
          itemName: 'Samaan ka Naam', price: 'Daam (₹)', qty: 'Kitna Hai',
          category: 'Category', unit: 'Unit', lowLevel: 'Kam Maal Alert', expiryDate: 'Expiry Date (Optional)',
          completeSale: 'Bill Pakka Karo', todaysRegister: 'Aaj ki Bikri', undo: 'Wapas',
          cash: 'Cash', upi: 'UPI', selectCustomer: 'Grahak chuno…', newCustomerOpt: '+ Naya grahak jodo',
          newCustomerName: 'Grahak ka naam',
          addCustomer: '+ Grahak', sortBalance: 'Zyada Udhar', sortOverdue: 'Purana Baki',
          daysPending: 'din se baki', todayLabel: 'Aaj', settled: 'Hisab Clear',
          recordPayment: 'Jaldi Jama Karo', customAmount: 'Dusri rakam ₹', gotPayment: 'Jama Karo',
          addUdhar: '+ Udhar Jodo', draftReminder: 'Reminder Bhejo', recentActivity: 'Pichla Hisab',
          gentle: 'Naram', friendly: 'Dostana', firm: 'Thoda Sakht',
          copyMsg: 'Copy Karo', shareWa: 'WhatsApp Bhejo',
          settings: 'Dukaan Settings & Backup', shopName: 'Dukaan ka Naam', ownerName: 'Malik ka Naam',
          phone: 'Phone Number', upiId: 'UPI ID (reminder ke liye)', exportBackup: 'Backup Download',
          importBackup: 'Backup Wapas Lao', resetSample: 'Sample Data Lao', confirmReset: 'Pakka? Dobara dabao',
          reviewTitle: 'Check Karo aur Save Karo', saveAll: 'Sab Save Karo', addRow: '+ Nayi Line',
          noSalesToday: 'Aaj abhi koi bikri nahi hui.',
          noCustomers: 'Abhi koi udhar grahak nahi hai.',
          noItems: 'Koi samaan nahi mila — naya maal jodo.',
          chips: [
            'Ramesh ne 500 jama kiye',
            'Sold 2 oil and 1 atta to Ramesh on udhar',
            'Added 10 Amul milk expiring 28 Dec'
          ]
        }
      };

      function isoDateOffset(days) {
        const d = new Date();
        d.setHours(12, 0, 0, 0);
        d.setDate(d.getDate() + days);
        return d.toISOString().slice(0, 10);
      }

      function todayISO() { return isoDateOffset(0); }

      function uid(prefix) {
        return prefix + '_' + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-3);
      }

      function createSampleState() {
        const now = Date.now();
        return {
          profile: {
            shopName: 'Apna Kirana',
            ownerName: 'Rajesh Gupta',
            phone: '9876543210',
            upiId: 'apnakirana@upi',
            lang: 'en'
          },
          inventory: [
            { id: 'i1', name: 'Aashirvaad Atta 5kg', category: 'Staples', qty: 9, unit: 'pkt', price: 245, lowThreshold: 4, expiry: isoDateOffset(45), updatedAt: now },
            { id: 'i2', name: 'Fortune Sunflower Oil 1L', category: 'Oils & Spices', qty: 12, unit: 'L', price: 145, lowThreshold: 5, expiry: isoDateOffset(90), updatedAt: now },
            { id: 'i3', name: 'Amul Taaza Milk 500ml', category: 'Dairy', qty: 7, unit: 'pkt', price: 28, lowThreshold: 5, expiry: isoDateOffset(2), updatedAt: now },
            { id: 'i4', name: 'Britannia Bread', category: 'Dairy', qty: 4, unit: 'pkt', price: 45, lowThreshold: 3, expiry: isoDateOffset(1), updatedAt: now },
            { id: 'i5', name: 'Tata Salt 1kg', category: 'Staples', qty: 2, unit: 'pkt', price: 28, lowThreshold: 5, expiry: isoDateOffset(180), updatedAt: now },
            { id: 'i6', name: 'Maggi Masala Noodles', category: 'Snacks', qty: 22, unit: 'pkt', price: 14, lowThreshold: 8, expiry: isoDateOffset(65), updatedAt: now },
            { id: 'i7', name: 'Red Label Tea 250g', category: 'Beverages', qty: 2, unit: 'pkt', price: 155, lowThreshold: 4, expiry: isoDateOffset(120), updatedAt: now },
            { id: 'i8', name: 'Amul Butter 100g', category: 'Dairy', qty: 3, unit: 'pkt', price: 60, lowThreshold: 3, expiry: isoDateOffset(-1), updatedAt: now },
            { id: 'i9', name: 'Parle-G Gold Biscuit', category: 'Snacks', qty: 16, unit: 'pkt', price: 10, lowThreshold: 6, expiry: isoDateOffset(50), updatedAt: now },
            { id: 'i10', name: 'Surf Excel Quick Wash 500g', category: 'Household', qty: 6, unit: 'pkt', price: 98, lowThreshold: 3, expiry: '', updatedAt: now }
          ],
          sales: [
            {
              id: 's1',
              items: [{ itemId: 'i1', name: 'Aashirvaad Atta 5kg', qty: 1, price: 245 }, { itemId: 'i5', name: 'Tata Salt 1kg', qty: 1, price: 28 }],
              total: 273,
              payment: 'upi',
              customerId: '',
              customerName: '',
              date: todayISO(),
              timestamp: now - 3600000 * 2
            },
            {
              id: 's2',
              items: [{ itemId: 'i2', name: 'Fortune Sunflower Oil 1L', qty: 2, price: 145 }, { itemId: 'i6', name: 'Maggi Masala Noodles', qty: 4, price: 14 }],
              total: 346,
              payment: 'cash',
              customerId: '',
              customerName: '',
              date: todayISO(),
              timestamp: now - 3600000
            }
          ],
          customers: [
            {
              id: 'c1', name: 'Ramesh Sharma', phone: '9811122334', note: 'Gali No. 3',
              transactions: [
                { id: 't1', type: 'credit', amount: 1140, note: 'Atta, oil, pulses', date: isoDateOffset(-12) },
                { id: 't2', type: 'payment', amount: 300, note: 'Cash received', date: isoDateOffset(-5) }
              ]
            },
            {
              id: 'c2', name: 'Ajay Verma', phone: '9822233445', note: 'Near Shiv Mandir',
              transactions: [
                { id: 't3', type: 'credit', amount: 1250, note: 'Monthly ration', date: isoDateOffset(-16) }
              ]
            },
            {
              id: 'c3', name: 'Sunita Devi', phone: '9833344556', note: '',
              transactions: [
                { id: 't4', type: 'credit', amount: 420, note: 'Milk, tea, sugar', date: isoDateOffset(-6) }
              ]
            },
            {
              id: 'c4', name: 'Meena Gupta', phone: '9844455667', note: '',
              transactions: [
                { id: 't5', type: 'credit', amount: 190, note: 'Bread & snacks', date: isoDateOffset(-2) }
              ]
            }
          ]
        };
      }

      function loadState() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (!raw) return createSampleState();
          const parsed = JSON.parse(raw);
          if (!parsed || !parsed.profile || !Array.isArray(parsed.inventory)) return createSampleState();
          return parsed;
        } catch (e) {
          return createSampleState();
        }
      }

      let state = loadState();

      function saveState() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) {
          // Ignore storage quota or private-mode restrictions
        }
      }

      // Ephemeral UI state
      const ui = {
        tab: 'today',
        smartInput: '',
        smartAlert: '',
        listening: false,
        stockSearch: '',
        stockFilter: 'all',
        salesSearch: '',
        salesCategory: 'All',
        cart: {},
        payMethod: 'cash',
        saleCustomerId: '',
        saleNewCustomer: '',
        udharSort: 'balance',
        resetConfirm: false
      };

      let recognition = null;
      let toastTimer = null;

      function t(key) {
        return (DICT[state.profile.lang] || DICT.en)[key] || key;
      }

      function esc(str) {
        return String(str == null ? '' : str)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
      }

      function formatRs(n) {
        const num = Number(n) || 0;
        return '₹' + num.toLocaleString('en-IN');
      }

      function daysUntil(dateStr) {
        if (!dateStr) return null;
        const target = new Date(dateStr + 'T12:00:00');
        const now = new Date(todayISO() + 'T12:00:00');
        return Math.round((target - now) / 86400000);
      }

      function formatShortDate(dateStr) {
        if (!dateStr) return '';
        const d = new Date(dateStr + 'T12:00:00');
        return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
      }

      function customerBalance(c) {
        return (c.transactions || []).reduce((sum, tx) => sum + (tx.type === 'credit' ? Number(tx.amount) : -Number(tx.amount)), 0);
      }

      function customerPendingDays(c) {
        if (customerBalance(c) <= 0) return 0;
        const credits = (c.transactions || []).filter(tx => tx.type === 'credit').sort((a, b) => a.date.localeCompare(b.date));
        if (!credits.length) return 0;
        const diff = -daysUntil(credits[0].date);
        return Math.max(0, diff);
      }

      function customerLastActivity(c) {
        const txs = [...(c.transactions || [])].sort((a, b) => b.date.localeCompare(a.date));
        return txs.length ? formatShortDate(txs[0].date) : '—';
      }

      function initials(name) {
        const parts = String(name || '?').trim().split(/\s+/);
        return ((parts[0] || '')[0] || '').toUpperCase() + ((parts[1] || '')[0] || '').toUpperCase();
      }

      function showToast(msg, undoFn) {
        clearTimeout(toastTimer);
        const root = document.getElementById('toastRoot');
        root.innerHTML = `<div class="toast"><span>${esc(msg)}</span>${undoFn ? `<button id="toastUndoBtn">${esc(t('undo'))}</button>` : ''}</div>`;
        if (undoFn) {
          document.getElementById('toastUndoBtn').onclick = () => {
            undoFn();
            root.innerHTML = '';
          };
        }
        toastTimer = setTimeout(() => { root.innerHTML = ''; }, 4200);
      }

      function closeModal() {
        document.getElementById('modalRoot').innerHTML = '';
        ui.resetConfirm = false;
      }

      // Smart Offline NLP Parser (English & Hinglish)
      function matchItemByText(fragment) {
        const clean = fragment.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').trim();
        if (!clean) return null;
        let best = null;
        let bestScore = 0;
        for (const item of state.inventory) {
          const nameLow = item.name.toLowerCase();
          if (nameLow.includes(clean) || clean.includes(nameLow)) return item;
          const words = clean.split(/\s+/).filter(w => w.length > 1);
          let score = 0;
          for (const w of words) {
            if (nameLow.includes(w)) score += w.length;
          }
          if (score > bestScore) { bestScore = score; best = item; }
        }
        return bestScore >= 3 ? best : null;
      }

      function matchCustomerByText(text) {
        const low = text.toLowerCase();
        for (const c of state.customers) {
          const first = c.name.toLowerCase().split(/\s+/)[0];
          if (low.includes(c.name.toLowerCase()) || (first.length >= 3 && new RegExp('\\b' + first + '\\b', 'i').test(low))) {
            return c;
          }
        }
        return null;
      }

      function parseExpiryFromText(text) {
        const isoMatch = text.match(/\b(20\d{2}-\d{2}-\d{2})\b/);
        if (isoMatch) return isoMatch[1];
        if (/\b(tomorrow|kal)\b/i.test(text)) return isoDateOffset(1);
        const months = { jan:0, feb:1, mar:2, apr:3, may:4, jun:5, jul:6, aug:7, sep:8, oct:9, nov:10, dec:11 };
        const m = text.match(/\b(\d{1,2})\s*(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b/i);
        if (m) {
          const day = Number(m[1]);
          const mon = months[m[2].slice(0, 3).toLowerCase()];
          const now = new Date();
          let year = now.getFullYear();
          const candidate = new Date(year, mon, day, 12, 0, 0);
          if (candidate < new Date(now.getFullYear(), now.getMonth(), now.getDate() - 30)) year += 1;
          return `${year}-${String(mon + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        }
        return '';
      }

      function parseSmartInput(raw) {
        const text = raw.trim();
        const low = text.toLowerCase();
        const actions = [];
        const matchedCustomer = matchCustomerByText(text);

        // 1. Payment received pattern
        if (/(jama|paid|payment|received|diye|diya|wapas|clear|bhar)/.test(low)) {
          const amtMatch = text.match(/(?:₹|rs\.?\s*)?(\d+(?:\.\d+)?)/i);
          let custName = matchedCustomer ? matchedCustomer.name : '';
          if (!custName) {
            const nameMatch = text.match(/^([A-Za-z]+(?:\s+[A-Za-z]+)?)\s+(?:ne|paid|gave|jama)/i);
            custName = nameMatch ? nameMatch[1] : 'Customer';
          }
          actions.push({
            checked: true,
            kind: 'payment',
            customerName: custName,
            amount: amtMatch ? Number(amtMatch[1]) : 100,
            note: text
          });
          return actions;
        }

        // 2. Restock / Add stock pattern
        if (/(added|add\b|restock|stock|aaya|laaya|expir|bought|mangwaya)/.test(low) && !/(sold|becha|udhar|upi|cash)/.test(low)) {
          const expiry = parseExpiryFromText(text);
          const stripped = text
            .replace(/\b(added|add|restock|stock|aaya|laaya|bought|mangwaya|expiring|expires|expiry|on|ko|new)\b/gi, ' ')
            .replace(/\b\d{1,2}\s*(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b/gi, ' ')
            .replace(/\b20\d{2}-\d{2}-\d{2}\b/g, ' ');
          const chunks = stripped.split(/\band\b|,|&|\baur\b/i).map(s => s.trim()).filter(Boolean);
          for (const chunk of chunks) {
            const m = chunk.match(/(\d+)\s+(.+)/) || chunk.match(/(.+?)\s+(\d+)$/);
            const qty = m ? Number(isNaN(m[1]) ? m[2] : m[1]) : 1;
            const label = (m ? (isNaN(m[1]) ? m[1] : m[2]) : chunk).trim();
            const found = matchItemByText(label);
            actions.push({
              checked: true,
              kind: 'restock',
              itemId: found ? found.id : '',
              itemName: found ? found.name : (label || 'New Item'),
              qty: qty || 1,
              price: found ? found.price : 50,
              expiry: expiry || (found ? found.expiry : '')
            });
          }
          if (actions.length) return actions;
        }

        // 3. Sale / Udhar sale pattern
        let payMode = 'cash';
        if (/(udhar|credit|khata|baki)/.test(low)) payMode = 'udhar';
        else if (/\bupi\b|gpay|phonepe|paytm|online/.test(low)) payMode = 'upi';

        let custName = matchedCustomer ? matchedCustomer.name : '';
        if (!custName) {
          const toMatch = text.match(/(?:\bto\b|\bko\b)\s+([A-Za-z]+(?:\s+[A-Za-z]+)?)/i);
          if (toMatch) {
            custName = toMatch[1].replace(/\b(on|udhar|cash|upi|credit)\b/gi, '').trim();
          }
        }

        const itemPart = text
          .replace(/\b(sold|becha|sale|gave|diya|on|udhar|credit|cash|upi|gpay|phonepe|paytm|khata)\b/gi, ' ')
          .replace(/(?:\bto\b|\bko\b)\s+[A-Za-z]+(?:\s+[A-Za-z]+)?/gi, ' ')
          .trim();

        const parts = itemPart.split(/\band\b|,|&|\baur\b/i).map(s => s.trim()).filter(Boolean);
        for (const p of parts) {
          const m = p.match(/(\d+)\s+(.+)/);
          const qty = m ? Number(m[1]) : 1;
          const label = (m ? m[2] : p).trim();
          if (!label) continue;
          const found = matchItemByText(label);
          actions.push({
            checked: true,
            kind: 'sale',
            itemId: found ? found.id : '',
            itemName: found ? found.name : label,
            qty: qty || 1,
            price: found ? found.price : 50,
            payment: payMode,
            customerName: payMode === 'udhar' ? (custName || 'Walk-in Customer') : custName
          });
        }

        if (!actions.length) {
          actions.push({
            checked: true,
            kind: 'sale',
            itemId: state.inventory[0]?.id || '',
            itemName: state.inventory[0]?.name || text,
            qty: 1,
            price: state.inventory[0]?.price || 50,
            payment: payMode,
            customerName: custName
          });
        }
        return actions;
      }

      // Navigation Icons
      const ICONS = {
        today: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z"/></svg>',
        stock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/></svg>',
        sales: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
        udhar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M9 7h6M9 11h4"/></svg>'
      };

      function renderChrome() {
        document.getElementById('topShopName').textContent = state.profile.shopName || 'Apna Kirana';
        document.title = (state.profile.shopName || 'Apna Kirana') + ' — Smart Shop Notebook';
        document.getElementById('langToggleBtn').textContent = state.profile.lang === 'en' ? 'Hinglish' : 'English';

        const tabs = ['today', 'stock', 'sales', 'udhar'];
        document.getElementById('bottomNav').innerHTML = tabs.map(tab => `
          <button class="nav-item ${ui.tab === tab ? 'active' : ''}" data-nav="${tab}">
            ${ICONS[tab]}
            <span>${esc(t(tab))}</span>
          </button>
        `).join('');

        document.getElementById('sidebar').innerHTML = `
          <div class="side-brand">
            <span class="brand-mark">₹</span>
            <div style="min-width:0">
              <div class="brand-title">${esc(state.profile.shopName || 'Apna Kirana')}</div>
              <div class="muted" style="font-size:12px">${esc(state.profile.ownerName || '')}</div>
            </div>
          </div>
          ${tabs.map(tab => `
            <button class="side-nav-btn ${ui.tab === tab ? 'active' : ''}" data-nav="${tab}">
              ${ICONS[tab]}
              <span>${esc(t(tab))}</span>
            </button>
          `).join('')}
          <div class="side-foot">
            <button class="btn btn-soft" id="sideSettingsBtn">${esc(t('settings'))}</button>
          </div>
        `;

        document.querySelectorAll('[data-nav]').forEach(btn => {
          btn.onclick = () => {
            ui.tab = btn.dataset.nav;
            render();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          };
        });

        const sideSet = document.getElementById('sideSettingsBtn');
        if (sideSet) sideSet.onclick = openSettingsModal;
      }

      function getAttentionItems() {
        const list = [];
        for (const item of state.inventory) {
          const d = daysUntil(item.expiry);
          if (d !== null && d < 0 && item.qty > 0) {
            list.push({
              priority: 1,
              type: 'expired',
              id: item.id,
              title: item.name,
              tag: `${t('expired')} · ${formatShortDate(item.expiry)}`,
              tagClass: 'status-red',
              meta: `${item.qty} ${item.unit} left`,
              btnLabel: t('clearOne')
            });
          } else if (d !== null && d <= 7 && item.qty > 0) {
            list.push({
              priority: 2,
              type: 'expiring',
              id: item.id,
              title: item.name,
              tag: d === 0 ? 'Expires today' : d === 1 ? 'Expires tomorrow' : `Expires in ${d} days`,
              tagClass: 'status-amber',
              meta: `${item.qty} ${item.unit} · ${formatShortDate(item.expiry)}`,
              btnLabel: t('clearOne')
            });
          }
          if (item.qty <= item.lowThreshold) {
            list.push({
              priority: 3,
              type: 'low',
              id: item.id,
              title: item.name,
              tag: item.qty === 0 ? 'Out of stock' : `${t('lowStock')} · ${item.qty} ${item.unit} left`,
              tagClass: item.qty === 0 ? 'status-red' : 'status-amber',
              meta: `${formatRs(item.price)} / ${item.unit}`,
              btnLabel: t('restock')
            });
          }
        }
        for (const c of state.customers) {
          const bal = customerBalance(c);
          const days = customerPendingDays(c);
          if (bal > 0 && days >= 7) {
            list.push({
              priority: 2,
              type: 'overdue',
              id: c.id,
              title: c.name,
              tag: `${formatRs(bal)} · ${days} ${t('daysPending')}`,
              tagClass: 'status-red',
              meta: c.phone || 'Udhar pending',
              btnLabel: t('remind')
            });
          }
        }
        return list.sort((a, b) => a.priority - b.priority);
      }

      function renderToday() {
        const todaysSalesList = state.sales.filter(s => s.date === todayISO());
        const todaysTotal = todaysSalesList.reduce((sum, s) => sum + Number(s.total), 0);
        const totalUdhar = state.customers.reduce((sum, c) => sum + Math.max(0, customerBalance(c)), 0);
        const pendingCustomers = state.customers.filter(c => customerBalance(c) > 0).length;
        const attention = getAttentionItems();
        const chips = t('chips');

        return `
          <div class="kpi-grid">
            <div class="kpi-card" id="kpiSales">
              <div class="kpi-label">${esc(t('todaysSales'))}</div>
              <div class="kpi-value green mono">${formatRs(todaysTotal)}</div>
              <div class="kpi-sub">${todaysSalesList.length} ${todaysSalesList.length === 1 ? 'bill' : 'bills'}</div>
            </div>
            <div class="kpi-card" id="kpiUdhar">
              <div class="kpi-label">${esc(t('pendingUdhar'))}</div>
              <div class="kpi-value ${totalUdhar > 0 ? 'red' : 'green'} mono">${formatRs(totalUdhar)}</div>
              <div class="kpi-sub">${pendingCustomers} ${pendingCustomers === 1 ? 'customer' : 'customers'}</div>
            </div>
          </div>

          <div class="quick-tiles">
            <button class="action-tile primary" data-go-tab="sales">
              <span class="tile-icon">${ICONS.sales}</span>
              <span>${esc(t('newSale'))}</span>
            </button>
            <button class="action-tile" data-go-tab="stock">
              <span class="tile-icon">${ICONS.stock}</span>
              <span>${esc(t('checkStock'))}</span>
            </button>
            <button class="action-tile" data-go-tab="udhar">
              <span class="tile-icon">${ICONS.udhar}</span>
              <span>${esc(t('udharBook'))}</span>
            </button>
          </div>

          <section class="smart-card">
            <div class="smart-top">
              <div>
                <h2 style="font-size:17px">${esc(t('smartTitle'))}</h2>
                <div class="muted">${esc(t('smartSub'))}</div>
              </div>
            </div>

            <div class="smart-actions">
              <button class="mic-hero-btn ${ui.listening ? 'listening' : ''}" id="micBtn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20">
                  <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>
                </svg>
                <span>${esc(ui.listening ? t('listening') : t('speak'))}</span>
              </button>
              <button class="scan-hero-btn" id="scanBtn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20">
                  <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/>
                  <circle cx="12" cy="13" r="3"/>
                </svg>
                <span>${esc(t('scanPhoto'))}</span>
              </button>
            </div>

            <div class="smart-input-row">
              <input class="input" id="smartInput" value="${esc(ui.smartInput)}" placeholder="${esc(t('smartPlaceholder'))}" />
              <button class="btn btn-primary" id="smartGoBtn">${esc(t('go'))}</button>
            </div>

            <div class="chips-row">
              ${chips.map((ch, idx) => `<button class="chip" data-chip="${idx}">${esc(ch)}</button>`).join('')}
            </div>

            ${ui.smartAlert ? `<div class="inline-alert">${esc(ui.smartAlert)}</div>` : ''}
          </section>

          <div class="section-head">
            <h2>${esc(t('needsAttention'))}</h2>
            <span class="muted mono">${attention.length}</span>
          </div>

          ${attention.length ? `
            <div class="stack">
              ${attention.map((a, idx) => `
                <div class="attention-card">
                  <div style="min-width:0">
                    <div style="font-weight:700">${esc(a.title)}</div>
                    <div class="muted" style="font-size:13px">${esc(a.meta)}</div>
                    <span class="status-text ${a.tagClass}">${esc(a.tag)}</span>
                  </div>
                  <button class="btn btn-soft btn-sm" data-attn="${idx}">${esc(a.btnLabel)}</button>
                </div>
              `).join('')}
            </div>
          ` : `<div class="empty">${esc(t('allClear'))}</div>`}
        `;
      }

      function renderStock() {
        const q = ui.stockSearch.trim().toLowerCase();
        const counts = { all: 0, low: 0, expiring: 0, expired: 0 };

        const enriched = state.inventory.map(item => {
          const d = daysUntil(item.expiry);
          const isLow = item.qty <= item.lowThreshold;
          const isExpired = d !== null && d < 0;
          const isExpiring = d !== null && d >= 0 && d <= 7;
          counts.all++;
          if (isLow) counts.low++;
          if (isExpiring) counts.expiring++;
          if (isExpired) counts.expired++;
          return { item, d, isLow, isExpired, isExpiring };
        });

        const filtered = enriched.filter(x => {
          if (q && !x.item.name.toLowerCase().includes(q) && !x.item.category.toLowerCase().includes(q)) return false;
          if (ui.stockFilter === 'low') return x.isLow;
          if (ui.stockFilter === 'expiring') return x.isExpiring;
          if (ui.stockFilter === 'expired') return x.isExpired;
          return true;
        });

        return `
          <div class="toolbar">
            <input class="input" id="stockSearch" value="${esc(ui.stockSearch)}" placeholder="${esc(t('searchItems'))}" />
            <button class="btn btn-primary" id="addStockBtn">${esc(t('addItem'))}</button>
          </div>

          <div class="filter-row">
            <button class="pill ${ui.stockFilter === 'all' ? 'active' : ''}" data-sfilter="all">${esc(t('all'))} (${counts.all})</button>
            <button class="pill ${ui.stockFilter === 'low' ? 'active' : ''}" data-sfilter="low">${esc(t('lowStock'))} (${counts.low})</button>
            <button class="pill ${ui.stockFilter === 'expiring' ? 'active' : ''}" data-sfilter="expiring">${esc(t('expiringSoon'))} (${counts.expiring})</button>
            <button class="pill ${ui.stockFilter === 'expired' ? 'active' : ''}" data-sfilter="expired">${esc(t('expired'))} (${counts.expired})</button>
          </div>

          ${filtered.length ? `
            <div class="stack">
              ${filtered.map(({ item, d, isLow, isExpired, isExpiring }) => {
                const maxBar = Math.max(item.lowThreshold * 3, 12);
                const pct = Math.min(100, Math.round((item.qty / maxBar) * 100));
                const barColor = item.qty === 0 || isExpired ? 'red' : (isLow || isExpiring ? 'amber' : 'green');
                let statusHtml = '';
                if (isExpired) statusHtml = `<span class="status-text status-red">${esc(t('expired'))} · ${formatShortDate(item.expiry)}</span>`;
                else if (isExpiring) statusHtml = `<span class="status-text status-amber">${d === 0 ? 'Expires today' : d === 1 ? 'Expires tomorrow' : 'Expires in ' + d + 'd'}</span>`;
                else if (item.qty === 0) statusHtml = `<span class="status-text status-red">Out of stock</span>`;
                else if (isLow) statusHtml = `<span class="status-text status-amber">${esc(t('lowStock'))} · ${item.qty} left</span>`;

                return `
                  <div class="stock-card">
                    <div class="stock-top">
                      <div style="min-width:0">
                        <div class="stock-name" data-edit-item="${item.id}">${esc(item.name)}</div>
                        <div class="stock-meta">
                          ${esc(item.category)} · <span class="mono">${formatRs(item.price)}</span> / ${esc(item.unit)}${item.expiry ? ' · Exp ' + formatShortDate(item.expiry) : ''}
                        </div>
                        ${statusHtml}
                      </div>
                      <button class="btn btn-soft btn-sm" data-edit-item="${item.id}">Edit</button>
                    </div>
                    <div class="stock-controls">
                      <div class="shelf-wrap">
                        <div class="shelf-track">
                          <div class="shelf-fill ${barColor}" style="width:${pct}%"></div>
                        </div>
                      </div>
                      <div class="stepper">
                        <button class="step-btn" data-step="${item.id}" data-delta="-1" aria-label="Decrease">−</button>
                        <span class="step-qty">${item.qty}</span>
                        <button class="step-btn plus" data-step="${item.id}" data-delta="1" aria-label="Increase">+</button>
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : `<div class="empty">${esc(t('noItems'))}</div>`}
        `;
      }

      function renderSales() {
        const q = ui.salesSearch.trim().toLowerCase();
        const cats = ['All', ...Array.from(new Set(state.inventory.map(i => i.category)))];
        const filtered = state.inventory.filter(item => {
          if (ui.salesCategory !== 'All' && item.category !== ui.salesCategory) return false;
          if (q && !item.name.toLowerCase().includes(q)) return false;
          return true;
        });

        const todaysSales = state.sales.filter(s => s.date === todayISO()).sort((a, b) => b.timestamp - a.timestamp);

        return `
          <div class="toolbar">
            <input class="input" id="salesSearch" value="${esc(ui.salesSearch)}" placeholder="${esc(t('searchItems'))}" />
          </div>

          <div class="filter-row">
            ${cats.map(cat => `
              <button class="pill ${ui.salesCategory === cat ? 'active' : ''}" data-scat="${esc(cat)}">${esc(cat)}</button>
            `).join('')}
          </div>

          <div class="sales-grid">
            ${filtered.map(item => {
              const qtyInCart = ui.cart[item.id] || 0;
              return `
                <div class="sale-tile ${qtyInCart > 0 ? 'in-cart' : ''}" data-tile-add="${item.id}">
                  ${qtyInCart > 0 ? `<span class="tile-badge">${qtyInCart}</span>` : ''}
                  <div style="padding-right:${qtyInCart > 0 ? '32px' : '0'}">
                    <div style="font-weight:700;font-size:15px">${esc(item.name)}</div>
                    <div class="muted" style="font-size:12.5px;margin-top:3px">${item.qty} ${esc(item.unit)} left</div>
                  </div>
                  <div class="sale-tile-foot">
                    <span class="mono" style="font-weight:700;font-size:16px;color:var(--green)">${formatRs(item.price)}</span>
                    ${qtyInCart > 0 ? `<button class="tile-minus" data-tile-sub="${item.id}" aria-label="Remove one">−</button>` : ''}
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="section-head" style="margin-top:26px">
            <h2>${esc(t('todaysRegister'))}</h2>
            <span class="muted mono">${todaysSales.length}</span>
          </div>

          ${todaysSales.length ? `
            <div class="card">
              ${todaysSales.map(s => {
                const time = new Date(s.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
                const summary = s.items.map(it => `${it.qty}× ${it.name}`).join(', ');
                return `
                  <div class="tx-row">
                    <div style="min-width:0">
                      <div style="font-weight:600;font-size:14.5px">${esc(summary)}</div>
                      <div class="muted" style="font-size:12.5px">${time} · ${s.payment.toUpperCase()}${s.customerName ? ' · ' + esc(s.customerName) : ''}</div>
                    </div>
                    <div style="display:flex;align-items:center;gap:10px;flex-shrink:0">
                      <span class="mono" style="font-weight:700;color:var(--green)">${formatRs(s.total)}</span>
                      <button class="btn btn-soft btn-sm" data-undo-sale="${s.id}">${esc(t('undo'))}</button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : `<div class="empty">${esc(t('noSalesToday'))}</div>`}
        `;
      }

      function renderCheckoutBar() {
        const bar = document.getElementById('checkoutBar');
        const entries = Object.entries(ui.cart).filter(([, qty]) => qty > 0);
        if (ui.tab !== 'sales' || !entries.length) {
          bar.classList.add('hidden');
          bar.innerHTML = '';
          return;
        }
        let itemCount = 0;
        let total = 0;
        for (const [id, qty] of entries) {
          const item = state.inventory.find(i => i.id === id);
          if (item) { itemCount += qty; total += item.price * qty; }
        }
        bar.classList.remove('hidden');
        bar.innerHTML = `
          <div class="checkout-top">
            <div>
              <div class="muted" style="font-size:12.5px">${itemCount} ${itemCount === 1 ? 'item' : 'items'}</div>
              <div class="mono" style="font-size:22px;font-weight:700;color:var(--green)">${formatRs(total)}</div>
            </div>
            <div class="pay-pills">
              <button class="pay-pill ${ui.payMethod === 'cash' ? 'active' : ''}" data-pay="cash">${esc(t('cash'))}</button>
              <button class="pay-pill ${ui.payMethod === 'upi' ? 'active' : ''}" data-pay="upi">${esc(t('upi'))}</button>
              <button class="pay-pill ${ui.payMethod === 'udhar' ? 'active' : ''}" data-pay="udhar">${esc(t('udhar'))}</button>
            </div>
          </div>
          ${ui.payMethod === 'udhar' ? `
            <div class="grid-2">
              <select class="select" id="saleCustSelect">
                <option value="">${esc(t('selectCustomer'))}</option>
                ${state.customers.map(c => `<option value="${c.id}" ${ui.saleCustomerId === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
                <option value="__new__" ${ui.saleCustomerId === '__new__' ? 'selected' : ''}>${esc(t('newCustomerOpt'))}</option>
              </select>
              ${ui.saleCustomerId === '__new__'
                ? `<input class="input" id="saleNewCustInput" value="${esc(ui.saleNewCustomer)}" placeholder="${esc(t('newCustomerName'))}" />`
                : `<button class="btn btn-primary" id="completeSaleBtn">${esc(t('completeSale'))}</button>`
              }
            </div>
            ${ui.saleCustomerId === '__new__' ? `<button class="btn btn-primary" style="width:100%" id="completeSaleBtn">${esc(t('completeSale'))}</button>` : ''}
          ` : `
            <div style="display:flex;gap:8px">
              <button class="btn btn-soft" id="clearCartBtn">${esc(t('cancel'))}</button>
              <button class="btn btn-primary" style="flex:1" id="completeSaleBtn">${esc(t('completeSale'))} · ${formatRs(total)}</button>
            </div>
          `}
        `;

        bar.querySelectorAll('[data-pay]').forEach(btn => {
          btn.onclick = () => { ui.payMethod = btn.dataset.pay; renderCheckoutBar(); };
        });
        const custSel = document.getElementById('saleCustSelect');
        if (custSel) {
          custSel.onchange = () => { ui.saleCustomerId = custSel.value; renderCheckoutBar(); };
        }
        const newCustInp = document.getElementById('saleNewCustInput');
        if (newCustInp) {
          newCustInp.oninput = () => { ui.saleNewCustomer = newCustInp.value; };
        }
        const clearBtn = document.getElementById('clearCartBtn');
        if (clearBtn) {
          clearBtn.onclick = () => { ui.cart = {}; render(); };
        }
        document.getElementById('completeSaleBtn').onclick = completeSale;
      }

      function renderUdhar() {
        const list = [...state.customers].sort((a, b) => {
          if (ui.udharSort === 'overdue') return customerPendingDays(b) - customerPendingDays(a);
          return customerBalance(b) - customerBalance(a);
        });
        const total = list.reduce((s, c) => s + Math.max(0, customerBalance(c)), 0);

        return `
          <div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px">
            <div>
              <div class="muted">${esc(t('pendingUdhar'))}</div>
              <div class="kpi-value ${total > 0 ? 'red' : 'green'} mono">${formatRs(total)}</div>
            </div>
            <button class="btn btn-primary" id="addCustomerBtn">${esc(t('addCustomer'))}</button>
          </div>

          <div class="filter-row">
            <button class="pill ${ui.udharSort === 'balance' ? 'active' : ''}" data-usort="balance">${esc(t('sortBalance'))}</button>
            <button class="pill ${ui.udharSort === 'overdue' ? 'active' : ''}" data-usort="overdue">${esc(t('sortOverdue'))}</button>
          </div>

          ${list.length ? `
            <div class="stack">
              ${list.map(c => {
                const bal = customerBalance(c);
                const days = customerPendingDays(c);
                const overdue = bal > 0 && days >= 7;
                return `
                  <div class="customer-card" data-open-cust="${c.id}">
                    <div class="cust-main">
                      <div class="avatar ${overdue ? 'overdue' : ''}">${esc(initials(c.name))}</div>
                      <div style="min-width:0">
                        <div style="font-weight:700;font-size:16px">${esc(c.name)}</div>
                        <div class="muted" style="font-size:13px">
                          ${c.phone ? esc(c.phone) + ' · ' : ''}Last: ${customerLastActivity(c)}
                        </div>
                        ${bal > 0
                          ? `<span class="status-text ${overdue ? 'status-red' : 'status-amber'}">${days === 0 ? esc(t('todayLabel')) : `${days} ${esc(t('daysPending'))}`}</span>`
                          : `<span class="status-text status-green">${esc(t('settled'))}</span>`
                        }
                      </div>
                    </div>
                    <div class="mono" style="font-size:19px;font-weight:700;color:${bal > 0 ? 'var(--red)' : 'var(--green)'}">
                      ${formatRs(bal)}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : `<div class="empty">${esc(t('noCustomers'))}</div>`}
        `;
      }

      // Main Render
      function render() {
        renderChrome();
        const main = document.getElementById('appMain');
        if (ui.tab === 'today') main.innerHTML = renderToday();
        else if (ui.tab === 'stock') main.innerHTML = renderStock();
        else if (ui.tab === 'sales') main.innerHTML = renderSales();
        else main.innerHTML = renderUdhar();

        bindScreenEvents();
        renderCheckoutBar();
      }

      function bindScreenEvents() {
        // Today events
        const kpiSales = document.getElementById('kpiSales');
        if (kpiSales) kpiSales.onclick = () => { ui.tab = 'sales'; render(); };
        const kpiUdhar = document.getElementById('kpiUdhar');
        if (kpiUdhar) kpiUdhar.onclick = () => { ui.tab = 'udhar'; render(); };

        document.querySelectorAll('[data-go-tab]').forEach(btn => {
          btn.onclick = () => { ui.tab = btn.dataset.goTab; render(); };
        });

        const smartInp = document.getElementById('smartInput');
        if (smartInp) {
          smartInp.oninput = () => { ui.smartInput = smartInp.value; };
          smartInp.onkeydown = (e) => { if (e.key === 'Enter') handleSmartSubmit(); };
        }
        const smartGo = document.getElementById('smartGoBtn');
        if (smartGo) smartGo.onclick = handleSmartSubmit;

        const micBtn = document.getElementById('micBtn');
        if (micBtn) micBtn.onclick = toggleVoice;

        const scanBtn = document.getElementById('scanBtn');
        if (scanBtn) scanBtn.onclick = () => document.getElementById('photoScanInput').click();

        document.querySelectorAll('[data-chip]').forEach(btn => {
          btn.onclick = () => {
            ui.smartInput = t('chips')[Number(btn.dataset.chip)];
            ui.smartAlert = '';
            handleSmartSubmit();
          };
        });

        const attention = getAttentionItems();
        document.querySelectorAll('[data-attn]').forEach(btn => {
          btn.onclick = () => {
            const a = attention[Number(btn.dataset.attn)];
            if (!a) return;
            if (a.type === 'low') {
              adjustStock(a.id, 5);
              showToast(`Restocked +5 ${a.title}`);
            } else if (a.type === 'expired' || a.type === 'expiring') {
              const item = state.inventory.find(i => i.id === a.id);
              if (item) {
                const prev = { qty: item.qty, expiry: item.expiry };
                item.qty = Math.max(0, item.qty - 1);
                if (a.type === 'expired') item.qty = 0;
                saveState();
                render();
                showToast(`Updated ${item.name}`, () => {
                  item.qty = prev.qty; item.expiry = prev.expiry; saveState(); render();
                });
              }
            } else if (a.type === 'overdue') {
              openReminderModal(a.id);
            }
          };
        });

        // Stock events
        const stockSearch = document.getElementById('stockSearch');
        if (stockSearch) {
          stockSearch.oninput = () => {
            ui.stockSearch = stockSearch.value;
            render();
            const el = document.getElementById('stockSearch');
            if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
          };
        }
        const addStockBtn = document.getElementById('addStockBtn');
        if (addStockBtn) addStockBtn.onclick = () => openItemModal(null);

        document.querySelectorAll('[data-sfilter]').forEach(btn => {
          btn.onclick = () => { ui.stockFilter = btn.dataset.sfilter; render(); };
        });

        document.querySelectorAll('[data-step]').forEach(btn => {
          btn.onclick = () => adjustStock(btn.dataset.step, Number(btn.dataset.delta));
        });

        document.querySelectorAll('[data-edit-item]').forEach(el => {
          el.onclick = () => openItemModal(el.dataset.editItem);
        });

        // Sales events
        const salesSearch = document.getElementById('salesSearch');
        if (salesSearch) {
          salesSearch.oninput = () => {
            ui.salesSearch = salesSearch.value;
            render();
            const el = document.getElementById('salesSearch');
            if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
          };
        }
        document.querySelectorAll('[data-scat]').forEach(btn => {
          btn.onclick = () => { ui.salesCategory = btn.dataset.scat; render(); };
        });
        document.querySelectorAll('[data-tile-add]').forEach(tile => {
          tile.onclick = (e) => {
            if (e.target.closest('[data-tile-sub]')) return;
            const id = tile.dataset.tileAdd;
            ui.cart[id] = (ui.cart[id] || 0) + 1;
            render();
          };
        });
        document.querySelectorAll('[data-tile-sub]').forEach(btn => {
          btn.onclick = (e) => {
            e.stopPropagation();
            const id = btn.dataset.tileSub;
            ui.cart[id] = Math.max(0, (ui.cart[id] || 0) - 1);
            if (!ui.cart[id]) delete ui.cart[id];
            render();
          };
        });
        document.querySelectorAll('[data-undo-sale]').forEach(btn => {
          btn.onclick = () => undoSale(btn.dataset.undoSale);
        });

        // Udhar events
        const addCustBtn = document.getElementById('addCustomerBtn');
        if (addCustBtn) addCustBtn.onclick = openAddCustomerModal;

        document.querySelectorAll('[data-usort]').forEach(btn => {
          btn.onclick = () => { ui.udharSort = btn.dataset.usort; render(); };
        });
        document.querySelectorAll('[data-open-cust]').forEach(card => {
          card.onclick = () => openCustomerModal(card.dataset.openCust);
        });
      }

      // Core Mutations
      function adjustStock(id, delta) {
        const item = state.inventory.find(i => i.id === id);
        if (!item) return;
        item.qty = Math.max(0, Number(item.qty) + delta);
        item.updatedAt = Date.now();
        saveState();
        render();
      }

      function completeSale() {
        const entries = Object.entries(ui.cart).filter(([, qty]) => qty > 0);
        if (!entries.length) return;

        let cust = null;
        if (ui.payMethod === 'udhar') {
          if (ui.saleCustomerId === '__new__') {
            const name = ui.saleNewCustomer.trim();
            if (!name) { showToast('Enter customer name for Udhar'); return; }
            cust = { id: uid('c'), name, phone: '', note: '', transactions: [] };
            state.customers.unshift(cust);
          } else {
            cust = state.customers.find(c => c.id === ui.saleCustomerId);
            if (!cust) { showToast('Please select a customer for Udhar'); return; }
          }
        }

        const saleItems = [];
        let total = 0;
        for (const [id, qty] of entries) {
          const item = state.inventory.find(i => i.id === id);
          if (!item) continue;
          item.qty = Math.max(0, item.qty - qty);
          item.updatedAt = Date.now();
          saleItems.push({ itemId: item.id, name: item.name, qty, price: item.price });
          total += item.price * qty;
        }

        const saleId = uid('s');
        const sale = {
          id: saleId,
          items: saleItems,
          total,
          payment: ui.payMethod,
          customerId: cust ? cust.id : '',
          customerName: cust ? cust.name : '',
          date: todayISO(),
          timestamp: Date.now()
        };
        state.sales.unshift(sale);

        if (cust) {
          cust.transactions.unshift({
            id: uid('t'),
            type: 'credit',
            amount: total,
            note: saleItems.map(i => `${i.qty}× ${i.name}`).join(', '),
            date: todayISO(),
            saleId
          });
        }

        ui.cart = {};
        ui.saleCustomerId = '';
        ui.saleNewCustomer = '';
        ui.payMethod = 'cash';
        saveState();
        render();
        showToast(`Sale saved · ${formatRs(total)}`, () => undoSale(saleId));
      }

      function undoSale(saleId) {
        const idx = state.sales.findIndex(s => s.id === saleId);
        if (idx === -1) return;
        const sale = state.sales[idx];
        for (const line of sale.items) {
          const item = state.inventory.find(i => i.id === line.itemId);
          if (item) item.qty += line.qty;
        }
        if (sale.customerId) {
          const cust = state.customers.find(c => c.id === sale.customerId);
          if (cust) cust.transactions = cust.transactions.filter(tx => tx.saleId !== saleId);
        }
        state.sales.splice(idx, 1);
        saveState();
        render();
        showToast('Sale undone');
      }

      // Voice Recognition
      function toggleVoice() {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) {
          ui.smartAlert = 'Voice input is not supported in this browser — you can type directly below.';
          render();
          return;
        }
        if (ui.listening && recognition) {
          recognition.stop();
          ui.listening = false;
          render();
          return;
        }
        ui.smartAlert = '';
        recognition = new SR();
        recognition.lang = state.profile.lang === 'hinglish' ? 'hi-IN' : 'en-IN';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;
        ui.listening = true;
        render();

        recognition.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          ui.smartInput = transcript;
          ui.listening = false;
          render();
          handleSmartSubmit();
        };
        recognition.onerror = () => {
          ui.listening = false;
          ui.smartAlert = 'Could not hear clearly. Please try again or type your note.';
          render();
        };
        recognition.onend = () => {
          if (ui.listening) { ui.listening = false; render(); }
        };
        recognition.start();
      }

      function handleSmartSubmit() {
        const text = ui.smartInput.trim();
        if (!text) return;
        ui.smartAlert = '';
        const parsed = parseSmartInput(text);
        openReviewModal(parsed, null);
      }

      // Photo Scan Handler
      document.getElementById('photoScanInput').onchange = function (e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          openReviewModal([
            { checked: true, kind: 'restock', itemId: '', itemName: '', qty: 1, price: 50, expiry: '' }
          ], reader.result);
        };
        reader.readAsDataURL(file);
        e.target.value = '';
      };

      // Review & Confirm Modal
      function openReviewModal(rows, photoDataUrl) {
        const draft = rows.map(r => ({ ...r }));

        function draw() {
          document.getElementById('modalRoot').innerHTML = `
            <div class="modal-backdrop" id="modalBackdrop">
              <div class="sheet">
                <div class="sheet-head">
                  <h2 style="font-size:19px">${esc(t('reviewTitle'))}</h2>
                  <button class="icon-btn" id="closeSheetBtn" aria-label="Close">✕</button>
                </div>

                ${photoDataUrl ? `
                  <div style="margin-bottom:14px">
                    <img src="${photoDataUrl}" alt="Scanned note" style="width:100%;max-height:220px;object-fit:contain;border-radius:12px;border:1px solid var(--border);background:var(--bg)" />
                    <div class="muted" style="margin-top:6px;font-size:12.5px">Verify or enter items from your photo below, then tap Save All.</div>
                  </div>
                ` : ''}

                <div id="reviewList">
                  ${draft.map((r, i) => `
                    <div class="review-row">
                      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px">
                        <label style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:14px">
                          <input type="checkbox" data-rcheck="${i}" ${r.checked ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--green)" />
                          <span>Row ${i + 1}</span>
                        </label>
                        <select class="select" style="width:auto;min-height:36px;padding:4px 10px" data-rkind="${i}">
                          <option value="sale" ${r.kind === 'sale' ? 'selected' : ''}>Sale</option>
                          <option value="restock" ${r.kind === 'restock' ? 'selected' : ''}>Add Stock</option>
                          <option value="payment" ${r.kind === 'payment' ? 'selected' : ''}>Udhar Payment</option>
                        </select>
                      </div>

                      ${r.kind === 'payment' ? `
                        <div class="grid-2">
                          <div class="field" style="margin:0">
                            <label>Customer</label>
                            <input class="input" data-rfield="customerName" data-ridx="${i}" value="${esc(r.customerName || '')}" />
                          </div>
                          <div class="field" style="margin:0">
                            <label>Amount (₹)</label>
                            <input class="input mono" type="number" data-rfield="amount" data-ridx="${i}" value="${esc(r.amount || 0)}" />
                          </div>
                        </div>
                      ` : `
                        <div class="field">
                          <label>${esc(t('itemName'))}</label>
                          <input class="input" data-rfield="itemName" data-ridx="${i}" value="${esc(r.itemName || '')}" placeholder="e.g. Amul Milk" />
                        </div>
                        <div class="grid-2">
                          <div class="field" style="margin:0">
                            <label>Qty</label>
                            <input class="input mono" type="number" min="1" data-rfield="qty" data-ridx="${i}" value="${esc(r.qty || 1)}" />
                          </div>
                          <div class="field" style="margin:0">
                            <label>Unit Price (₹)</label>
                            <input class="input mono" type="number" min="0" data-rfield="price" data-ridx="${i}" value="${esc(r.price || 0)}" />
                          </div>
                        </div>
                        ${r.kind === 'sale' ? `
                          <div class="grid-2" style="margin-top:8px">
                            <div class="field" style="margin:0">
                              <label>Payment</label>
                              <select class="select" data-rfield="payment" data-ridx="${i}">
                                <option value="cash" ${r.payment === 'cash' ? 'selected' : ''}>Cash</option>
                                <option value="upi" ${r.payment === 'upi' ? 'selected' : ''}>UPI</option>
                                <option value="udhar" ${r.payment === 'udhar' ? 'selected' : ''}>Udhar</option>
                              </select>
                            </div>
                            <div class="field" style="margin:0">
                              <label>Customer (if Udhar)</label>
                              <input class="input" data-rfield="customerName" data-ridx="${i}" value="${esc(r.customerName || '')}" placeholder="Name" />
                            </div>
                          </div>
                        ` : `
                          <div class="field" style="margin:8px 0 0">
                            <label>${esc(t('expiryDate'))}</label>
                            <input class="input" type="date" data-rfield="expiry" data-ridx="${i}" value="${esc(r.expiry || '')}" />
                          </div>
                        `}
                      `}
                    </div>
                  `).join('')}
                </div>

                <div style="display:flex;gap:8px;margin-top:12px">
                  <button class="btn btn-soft" id="addReviewRowBtn">${esc(t('addRow'))}</button>
                  <button class="btn btn-primary" style="flex:1" id="confirmReviewBtn">${esc(t('saveAll'))}</button>
                </div>
              </div>
            </div>
          `;

          document.getElementById('closeSheetBtn').onclick = closeModal;
          document.getElementById('modalBackdrop').onclick = (e) => { if (e.target.id === 'modalBackdrop') closeModal(); };

          document.querySelectorAll('[data-rcheck]').forEach(el => {
            el.onchange = () => { draft[Number(el.dataset.rcheck)].checked = el.checked; };
          });
          document.querySelectorAll('[data-rkind]').forEach(el => {
            el.onchange = () => {
              const i = Number(el.dataset.rkind);
              draft[i].kind = el.value;
              if (el.value === 'payment' && !draft[i].amount) draft[i].amount = 100;
              if (el.value === 'sale' && !draft[i].payment) draft[i].payment = 'cash';
              draw();
            };
          });
          document.querySelectorAll('[data-rfield]').forEach(el => {
            el.oninput = () => {
              const i = Number(el.dataset.ridx);
              const f = el.dataset.rfield;
              draft[i][f] = (f === 'qty' || f === 'price' || f === 'amount') ? Number(el.value) : el.value;
            };
          });

          document.getElementById('addReviewRowBtn').onclick = () => {
            draft.push({ checked: true, kind: photoDataUrl ? 'restock' : 'sale', itemName: '', qty: 1, price: 50, payment: 'cash', expiry: '' });
            draw();
          };

          document.getElementById('confirmReviewBtn').onclick = () => {
            const active = draft.filter(r => r.checked);
            if (!active.length) { closeModal(); return; }
            applyReviewRows(active);
            ui.smartInput = '';
            closeModal();
            render();
            showToast(`Saved ${active.length} ${active.length === 1 ? 'entry' : 'entries'}`);
          };
        }

        draw();
      }

      function findOrCreateCustomer(name) {
        const clean = (name || '').trim() || 'Customer';
        let cust = state.customers.find(c => c.name.toLowerCase() === clean.toLowerCase()) || matchCustomerByText(clean);
        if (!cust) {
          cust = { id: uid('c'), name: clean, phone: '', note: '', transactions: [] };
          state.customers.unshift(cust);
        }
        return cust;
      }

      function applyReviewRows(rows) {
        const saleBuckets = {};

        for (const r of rows) {
          if (r.kind === 'payment') {
            const amt = Math.max(0, Number(r.amount) || 0);
            if (!amt) continue;
            const cust = findOrCreateCustomer(r.customerName);
            cust.transactions.unshift({
              id: uid('t'),
              type: 'payment',
              amount: amt,
              note: 'Payment received',
              date: todayISO()
            });
          } else if (r.kind === 'restock') {
            const name = (r.itemName || '').trim();
            if (!name) continue;
            const qty = Math.max(1, Number(r.qty) || 1);
            const price = Math.max(0, Number(r.price) || 0);
            const existing = state.inventory.find(i => i.id === r.itemId || i.name.toLowerCase() === name.toLowerCase()) || matchItemByText(name);
            if (existing) {
              existing.qty += qty;
              if (price > 0) existing.price = price;
              if (r.expiry) existing.expiry = r.expiry;
              existing.updatedAt = Date.now();
            } else {
              state.inventory.unshift({
                id: uid('i'),
                name,
                category: 'Staples',
                qty,
                unit: 'pkt',
                price: price || 50,
                lowThreshold: 3,
                expiry: r.expiry || '',
                updatedAt: Date.now()
              });
            }
          } else if (r.kind === 'sale') {
            const name = (r.itemName || '').trim();
            if (!name) continue;
            const qty = Math.max(1, Number(r.qty) || 1);
            const existing = state.inventory.find(i => i.id === r.itemId || i.name.toLowerCase() === name.toLowerCase()) || matchItemByText(name);
            const price = Number(r.price) || (existing ? existing.price : 50);
            if (existing) {
              existing.qty = Math.max(0, existing.qty - qty);
              existing.updatedAt = Date.now();
            }
            const pay = r.payment || 'cash';
            const cName = pay === 'udhar' ? (r.customerName || 'Customer') : '';
            const key = pay + '|' + cName.toLowerCase();
            if (!saleBuckets[key]) saleBuckets[key] = { pay, cName, items: [], total: 0 };
            saleBuckets[key].items.push({ itemId: existing ? existing.id : '', name: existing ? existing.name : name, qty, price });
            saleBuckets[key].total += qty * price;
          }
        }

        for (const bucket of Object.values(saleBuckets)) {
          const saleId = uid('s');
          let cust = null;
          if (bucket.pay === 'udhar') cust = findOrCreateCustomer(bucket.cName);
          state.sales.unshift({
            id: saleId,
            items: bucket.items,
            total: bucket.total,
            payment: bucket.pay,
            customerId: cust ? cust.id : '',
            customerName: cust ? cust.name : '',
            date: todayISO(),
            timestamp: Date.now()
          });
          if (cust) {
            cust.transactions.unshift({
              id: uid('t'),
              type: 'credit',
              amount: bucket.total,
              note: bucket.items.map(i => `${i.qty}× ${i.name}`).join(', '),
              date: todayISO(),
              saleId
            });
          }
        }
        saveState();
      }

      // Add / Edit Item Modal (Quick 3-field form + optional details toggle)
      function openItemModal(itemId) {
        const existing = itemId ? state.inventory.find(i => i.id === itemId) : null;
        let showMore = Boolean(existing && existing.expiry);

        function draw(vals) {
          document.getElementById('modalRoot').innerHTML = `
            <div class="modal-backdrop" id="modalBackdrop">
              <div class="sheet">
                <div class="sheet-head">
                  <h2 style="font-size:19px">${esc(existing ? t('editItem') : t('addItem'))}</h2>
                  <button class="icon-btn" id="closeSheetBtn">✕</button>
                </div>

                <div class="field">
                  <label>${esc(t('itemName'))}</label>
                  <input class="input" id="fName" value="${esc(vals.name)}" placeholder="e.g. Amul Gold Milk 500ml" />
                </div>
                <div class="grid-2">
                  <div class="field">
                    <label>${esc(t('price'))}</label>
                    <input class="input mono" id="fPrice" type="number" min="0" value="${esc(vals.price)}" />
                  </div>
                  <div class="field">
                    <label>${esc(t('qty'))}</label>
                    <input class="input mono" id="fQty" type="number" min="0" value="${esc(vals.qty)}" />
                  </div>
                </div>

                <button class="btn btn-soft btn-sm" id="toggleMoreBtn" style="margin-bottom:12px">
                  ${esc(showMore ? t('hideDetails') : t('moreDetails'))}
                </button>

                ${showMore ? `
                  <div class="grid-2">
                    <div class="field">
                      <label>${esc(t('category'))}</label>
                      <select class="select" id="fCat">
                        ${CATEGORIES.map(c => `<option value="${c}" ${vals.category === c ? 'selected' : ''}>${c}</option>`).join('')}
                      </select>
                    </div>
                    <div class="field">
                      <label>${esc(t('unit'))}</label>
                      <select class="select" id="fUnit">
                        ${UNITS.map(u => `<option value="${u}" ${vals.unit === u ? 'selected' : ''}>${u}</option>`).join('')}
                      </select>
                    </div>
                  </div>
                  <div class="grid-2">
                    <div class="field">
                      <label>${esc(t('lowLevel'))}</label>
                      <input class="input mono" id="fLow" type="number" min="0" value="${esc(vals.lowThreshold)}" />
                    </div>
                    <div class="field">
                      <label>${esc(t('expiryDate'))}</label>
                      <input class="input" id="fExp" type="date" value="${esc(vals.expiry)}" />
                    </div>
                  </div>
                ` : ''}

                <div style="display:flex;gap:8px;margin-top:8px">
                  ${existing ? `<button class="btn btn-danger" id="delItemBtn">${esc(t('delete'))}</button>` : ''}
                  <button class="btn btn-primary" style="flex:1" id="saveItemBtn">${esc(t('save'))}</button>
                </div>
              </div>
            </div>
          `;

          const readForm = () => ({
            name: document.getElementById('fName').value,
            price: document.getElementById('fPrice').value,
            qty: document.getElementById('fQty').value,
            category: document.getElementById('fCat') ? document.getElementById('fCat').value : vals.category,
            unit: document.getElementById('fUnit') ? document.getElementById('fUnit').value : vals.unit,
            lowThreshold: document.getElementById('fLow') ? document.getElementById('fLow').value : vals.lowThreshold,
            expiry: document.getElementById('fExp') ? document.getElementById('fExp').value : vals.expiry
          });

          document.getElementById('closeSheetBtn').onclick = closeModal;
          document.getElementById('modalBackdrop').onclick = (e) => { if (e.target.id === 'modalBackdrop') closeModal(); };
          document.getElementById('toggleMoreBtn').onclick = () => {
            const cur = readForm();
            showMore = !showMore;
            draw(cur);
          };

          if (existing) {
            document.getElementById('delItemBtn').onclick = () => {
              state.inventory = state.inventory.filter(i => i.id !== existing.id);
              saveState();
              closeModal();
              render();
              showToast('Item deleted');
            };
          }

          document.getElementById('saveItemBtn').onclick = () => {
            const cur = readForm();
            if (!cur.name.trim()) { showToast('Enter item name'); return; }
            if (existing) {
              existing.name = cur.name.trim();
              existing.price = Math.max(0, Number(cur.price) || 0);
              existing.qty = Math.max(0, Number(cur.qty) || 0);
              existing.category = cur.category;
              existing.unit = cur.unit;
              existing.lowThreshold = Math.max(0, Number(cur.lowThreshold) || 0);
              existing.expiry = cur.expiry;
              existing.updatedAt = Date.now();
            } else {
              state.inventory.unshift({
                id: uid('i'),
                name: cur.name.trim(),
                price: Math.max(0, Number(cur.price) || 0),
                qty: Math.max(0, Number(cur.qty) || 0),
                category: cur.category,
                unit: cur.unit,
                lowThreshold: Math.max(0, Number(cur.lowThreshold) || 3),
                expiry: cur.expiry,
                updatedAt: Date.now()
              });
            }
            saveState();
            closeModal();
            render();
            showToast(existing ? 'Item updated' : 'Item added');
          };
        }

        draw(existing ? { ...existing } : {
          name: '', price: '', qty: 10, category: 'Staples', unit: 'pkt', lowThreshold: 3, expiry: ''
        });
      }

      // Add Customer Modal
      function openAddCustomerModal() {
        document.getElementById('modalRoot').innerHTML = `
          <div class="modal-backdrop" id="modalBackdrop">
            <div class="sheet">
              <div class="sheet-head">
                <h2 style="font-size:19px">${esc(t('addCustomer'))}</h2>
                <button class="icon-btn" id="closeSheetBtn">✕</button>
              </div>
              <div class="field">
                <label>${esc(t('newCustomerName'))}</label>
                <input class="input" id="cName" placeholder="e.g. Suresh Tiwari" />
              </div>
              <div class="grid-2">
                <div class="field">
                  <label>Phone (Optional)</label>
                  <input class="input mono" id="cPhone" type="tel" placeholder="98xxxxxxxx" />
                </div>
                <div class="field">
                  <label>Opening Udhar (₹)</label>
                  <input class="input mono" id="cAmt" type="number" min="0" placeholder="0" />
                </div>
              </div>
              <button class="btn btn-primary" style="width:100%" id="saveCustBtn">${esc(t('save'))}</button>
            </div>
          </div>
        `;
        document.getElementById('closeSheetBtn').onclick = closeModal;
        document.getElementById('modalBackdrop').onclick = (e) => { if (e.target.id === 'modalBackdrop') closeModal(); };
        document.getElementById('saveCustBtn').onclick = () => {
          const name = document.getElementById('cName').value.trim();
          const phone = document.getElementById('cPhone').value.trim();
          const amt = Math.max(0, Number(document.getElementById('cAmt').value) || 0);
          if (!name) { showToast('Enter customer name'); return; }
          const txs = amt > 0 ? [{ id: uid('t'), type: 'credit', amount: amt, note: 'Opening balance', date: todayISO() }] : [];
          state.customers.unshift({ id: uid('c'), name, phone, note: '', transactions: txs });
          saveState();
          closeModal();
          render();
          showToast('Customer added');
        };
      }

      // Customer Detail Modal with One-Tap Preset Payment Buttons (₹100, ₹200, ₹500, Full)
      function openCustomerModal(custId) {
        const cust = state.customers.find(c => c.id === custId);
        if (!cust) return;
        let showAddCredit = false;

        function draw() {
          const bal = customerBalance(cust);
          const days = customerPendingDays(cust);
          document.getElementById('modalRoot').innerHTML = `
            <div class="modal-backdrop" id="modalBackdrop">
              <div class="sheet">
                <div class="sheet-head">
                  <div style="display:flex;align-items:center;gap:10px">
                    <div class="avatar ${bal > 0 && days >= 7 ? 'overdue' : ''}">${esc(initials(cust.name))}</div>
                    <div>
                      <h2 style="font-size:18px">${esc(cust.name)}</h2>
                      <div class="muted" style="font-size:13px">${esc(cust.phone || 'No phone saved')}</div>
                    </div>
                  </div>
                  <button class="icon-btn" id="closeSheetBtn">✕</button>
                </div>

                <div class="card" style="background:var(--bg);display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
                  <div>
                    <div class="muted">${esc(t('pendingUdhar'))}</div>
                    <div class="kpi-value mono ${bal > 0 ? 'red' : 'green'}">${formatRs(bal)}</div>
                  </div>
                  <button class="btn btn-primary btn-sm" id="openRemBtn">${esc(t('draftReminder'))}</button>
                </div>

                <div style="font-weight:700;font-size:14px">${esc(t('recordPayment'))}</div>
                <div class="preset-grid">
                  <button class="preset-btn mono" data-preset="100">₹100</button>
                  <button class="preset-btn mono" data-preset="200">₹200</button>
                  <button class="preset-btn mono" data-preset="500">₹500</button>
                  <button class="preset-btn full" data-preset="${Math.max(0, bal)}">Full</button>
                </div>

                <div style="display:flex;gap:8px;margin-bottom:12px">
                  <input class="input mono" id="customPayAmt" type="number" min="1" placeholder="${esc(t('customAmount'))}" />
                  <button class="btn btn-primary" id="saveCustomPay">${esc(t('gotPayment'))}</button>
                </div>

                <button class="btn btn-soft btn-sm" id="toggleCreditBtn" style="margin-bottom:10px">${esc(t('addUdhar'))}</button>
                ${showAddCredit ? `
                  <div class="review-row" style="margin-bottom:12px">
                    <div class="grid-2">
                      <input class="input mono" id="creditAmt" type="number" min="1" placeholder="Amount ₹" />
                      <input class="input" id="creditNote" placeholder="Items / note" />
                    </div>
                    <button class="btn btn-primary btn-sm" style="width:100%;margin-top:8px" id="saveCreditBtn">Add to Udhar</button>
                  </div>
                ` : ''}

                <div class="divider"></div>
                <div style="font-weight:700;font-size:14px;margin-bottom:6px">${esc(t('recentActivity'))}</div>
                ${(cust.transactions || []).length ? cust.transactions.slice(0, 12).map(tx => `
                  <div class="tx-row">
                    <div>
                      <div style="font-weight:600;font-size:14px">${esc(tx.note || (tx.type === 'credit' ? 'Udhar' : 'Payment'))}</div>
                      <div class="muted" style="font-size:12.5px">${formatShortDate(tx.date)}</div>
                    </div>
                    <span class="mono" style="font-weight:700;color:${tx.type === 'credit' ? 'var(--red)' : 'var(--green)'}">
                      ${tx.type === 'credit' ? '+' : '−'}${formatRs(tx.amount)}
                    </span>
                  </div>
                `).join('') : `<div class="muted">No transactions yet.</div>`}
              </div>
            </div>
          `;

          document.getElementById('closeSheetBtn').onclick = closeModal;
          document.getElementById('modalBackdrop').onclick = (e) => { if (e.target.id === 'modalBackdrop') closeModal(); };
          document.getElementById('openRemBtn').onclick = () => openReminderModal(cust.id);

          const addPay = (amt) => {
            if (!amt || amt <= 0) { showToast('Nothing pending to pay'); return; }
            const tx = { id: uid('t'), type: 'payment', amount: amt, note: 'Payment received', date: todayISO() };
            cust.transactions.unshift(tx);
            saveState();
            render();
            draw();
            showToast(`Received ${formatRs(amt)} from ${cust.name}`, () => {
              cust.transactions = cust.transactions.filter(x => x.id !== tx.id);
              saveState();
              render();
            });
          };

          document.querySelectorAll('[data-preset]').forEach(btn => {
            btn.onclick = () => addPay(Number(btn.dataset.preset));
          });
          document.getElementById('saveCustomPay').onclick = () => {
            addPay(Number(document.getElementById('customPayAmt').value));
          };
          document.getElementById('toggleCreditBtn').onclick = () => {
            showAddCredit = !showAddCredit;
            draw();
          };
          const saveCred = document.getElementById('saveCreditBtn');
          if (saveCred) {
            saveCred.onclick = () => {
              const amt = Number(document.getElementById('creditAmt').value);
              const note = document.getElementById('creditNote').value.trim() || 'Shop items';
              if (!amt || amt <= 0) return;
              cust.transactions.unshift({ id: uid('t'), type: 'credit', amount: amt, note, date: todayISO() });
              saveState();
              showAddCredit = false;
              render();
              draw();
              showToast(`Added ${formatRs(amt)} udhar`);
            };
          }
        }
        draw();
      }

      // Polite Payment Reminder Sheet
      function buildReminderMessage(cust, tone, lang) {
        const bal = Math.max(0, customerBalance(cust));
        const shop = state.profile.shopName || 'Apna Kirana';
        const upi = state.profile.upiId ? `\nUPI: ${state.profile.upiId}` : '';

        if (lang === 'hinglish') {
          if (tone === 'gentle') {
            return `Namaste ${cust.name} ji, ${shop} se bol rahe hain. Aapka ${formatRs(bal)} ka hisab baki hai. Jab bhi suvidha ho, kripya jama kar dijiyega.${upi}\nDhanyawad!`;
          }
          if (tone === 'firm') {
            return `Namaste ${cust.name} ji, ${shop} ka ${formatRs(bal)} udhar kaafi din se baki hai. Kripya aaj ya kal tak payment clear kar dein.${upi}\nShukriya.`;
          }
          return `Namaste ${cust.name} ji! ${shop} se yaad dilane ke liye message kiya hai — aapke khate mein ${formatRs(bal)} baki hain. Agli baar dukaan par ya UPI se bhej dijiyega.${upi}\nDhanyawad!`;
        } else {
          if (tone === 'gentle') {
            return `Namaste ${cust.name} ji, this is a gentle reminder from ${shop}. Your current balance is ${formatRs(bal)}. Please settle it whenever convenient.${upi}\nThank you!`;
          }
          if (tone === 'firm') {
            return `Hello ${cust.name} ji, your pending balance of ${formatRs(bal)} at ${shop} has been overdue for a while. Kindly clear the payment at the earliest.${upi}\nThank you.`;
          }
          return `Hi ${cust.name} ji, friendly reminder from ${shop} regarding your pending balance of ${formatRs(bal)}. You can pay at the shop or via UPI whenever you get a moment.${upi}\nThanks!`;
        }
      }

      function openReminderModal(custId) {
        const cust = state.customers.find(c => c.id === custId);
        if (!cust) return;
        let tone = 'friendly';
        let lang = state.profile.lang;

        function draw() {
          const msg = buildReminderMessage(cust, tone, lang);
          document.getElementById('modalRoot').innerHTML = `
            <div class="modal-backdrop" id="modalBackdrop">
              <div class="sheet">
                <div class="sheet-head">
                  <h2 style="font-size:19px">${esc(t('draftReminder'))} · ${esc(cust.name)}</h2>
                  <button class="icon-btn" id="closeSheetBtn">✕</button>
                </div>

                <div class="filter-row" style="margin-bottom:8px">
                  <button class="pill ${tone === 'gentle' ? 'active' : ''}" data-rtone="gentle">${esc(t('gentle'))}</button>
                  <button class="pill ${tone === 'friendly' ? 'active' : ''}" data-rtone="friendly">${esc(t('friendly'))}</button>
                  <button class="pill ${tone === 'firm' ? 'active' : ''}" data-rtone="firm">${esc(t('firm'))}</button>
                </div>

                <div class="filter-row">
                  <button class="pill ${lang === 'en' ? 'active' : ''}" data-rlang="en">English</button>
                  <button class="pill ${lang === 'hinglish' ? 'active' : ''}" data-rlang="hinglish">Hinglish</button>
                </div>

                <div class="field">
                  <textarea class="textarea" id="remTextarea" rows="5">${esc(msg)}</textarea>
                </div>

                <div style="display:flex;gap:8px">
                  <button class="btn btn-soft" style="flex:1" id="copyRemBtn">${esc(t('copyMsg'))}</button>
                  <button class="btn btn-primary" style="flex:1" id="waRemBtn">${esc(t('shareWa'))}</button>
                </div>
              </div>
            </div>
          `;

          document.getElementById('closeSheetBtn').onclick = closeModal;
          document.getElementById('modalBackdrop').onclick = (e) => { if (e.target.id === 'modalBackdrop') closeModal(); };
          document.querySelectorAll('[data-rtone]').forEach(b => { b.onclick = () => { tone = b.dataset.rtone; draw(); }; });
          document.querySelectorAll('[data-rlang]').forEach(b => { b.onclick = () => { lang = b.dataset.rlang; draw(); }; });

          document.getElementById('copyRemBtn').onclick = async () => {
            const text = document.getElementById('remTextarea').value;
            try { await navigator.clipboard.writeText(text); } catch (e) {
              const ta = document.getElementById('remTextarea'); ta.select(); document.execCommand('copy');
            }
            showToast('Message copied');
          };

          document.getElementById('waRemBtn').onclick = () => {
            const text = encodeURIComponent(document.getElementById('remTextarea').value);
            const digits = (cust.phone || '').replace(/\D/g, '');
            const phonePart = digits ? (digits.length === 10 ? '91' + digits : digits) : '';
            window.open(`https://wa.me/${phonePart}?text=${text}`, '_blank', 'noopener');
          };
        }
        draw();
      }

      // Shop Settings & JSON Backup Modal
      function openSettingsModal() {
        ui.resetConfirm = false;
        function draw() {
          document.getElementById('modalRoot').innerHTML = `
            <div class="modal-backdrop" id="modalBackdrop">
              <div class="sheet">
                <div class="sheet-head">
                  <h2 style="font-size:19px">${esc(t('settings'))}</h2>
                  <button class="icon-btn" id="closeSheetBtn">✕</button>
                </div>

                <div class="field">
                  <label>${esc(t('shopName'))}</label>
                  <input class="input" id="setShop" value="${esc(state.profile.shopName)}" />
                </div>
                <div class="grid-2">
                  <div class="field">
                    <label>${esc(t('ownerName'))}</label>
                    <input class="input" id="setOwner" value="${esc(state.profile.ownerName)}" />
                  </div>
                  <div class="field">
                    <label>${esc(t('phone'))}</label>
                    <input class="input mono" id="setPhone" value="${esc(state.profile.phone)}" />
                  </div>
                </div>
                <div class="field">
                  <label>${esc(t('upiId'))}</label>
                  <input class="input mono" id="setUpi" value="${esc(state.profile.upiId)}" placeholder="yourshop@upi" />
                </div>
                <button class="btn btn-primary" style="width:100%" id="saveSetBtn">${esc(t('save'))}</button>

                <div class="divider"></div>
                <div class="stack">
                  <button class="btn btn-soft" id="exportBtn">${esc(t('exportBackup'))}</button>
                  <button class="btn btn-soft" id="importBtn">${esc(t('importBackup'))}</button>
                  <input type="file" id="importFile" accept="application/json" class="hidden" />
                  <button class="btn btn-danger" id="resetBtn">${esc(ui.resetConfirm ? t('confirmReset') : t('resetSample'))}</button>
                </div>
              </div>
            </div>
          `;

          document.getElementById('closeSheetBtn').onclick = closeModal;
          document.getElementById('modalBackdrop').onclick = (e) => { if (e.target.id === 'modalBackdrop') closeModal(); };

          document.getElementById('saveSetBtn').onclick = () => {
            state.profile.shopName = document.getElementById('setShop').value.trim() || 'Apna Kirana';
            state.profile.ownerName = document.getElementById('setOwner').value.trim();
            state.profile.phone = document.getElementById('setPhone').value.trim();
            state.profile.upiId = document.getElementById('setUpi').value.trim();
            saveState();
            closeModal();
            render();
            showToast('Shop profile updated');
          };

          document.getElementById('exportBtn').onclick = () => {
            const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `apna-kirana-backup-${todayISO()}.json`;
            a.click();
            URL.revokeObjectURL(url);
            showToast('Backup downloaded');
          };

          document.getElementById('importBtn').onclick = () => document.getElementById('importFile').click();
          document.getElementById('importFile').onchange = (e) => {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
              try {
                const parsed = JSON.parse(reader.result);
                if (!parsed.profile || !Array.isArray(parsed.inventory)) throw new Error('Invalid');
                state = parsed;
                saveState();
                closeModal();
                render();
                showToast('Backup restored');
              } catch (err) {
                showToast('Invalid backup file');
              }
            };
            reader.readAsText(file);
          };

          document.getElementById('resetBtn').onclick = () => {
            if (!ui.resetConfirm) { ui.resetConfirm = true; draw(); return; }
            state = createSampleState();
            saveState();
            closeModal();
            render();
            showToast('Sample data restored');
          };
        }
        draw();
      }

      // Global Header Bindings
      document.getElementById('langToggleBtn').onclick = () => {
        state.profile.lang = state.profile.lang === 'en' ? 'hinglish' : 'en';
        saveState();
        render();
      };
      document.getElementById('openSettingsBtn').onclick = openSettingsModal;
      document.getElementById('openSettingsBrand').onclick = openSettingsModal;

      render();
    })();
  
