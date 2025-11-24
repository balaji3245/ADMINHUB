const allSideMenu = document.querySelectorAll('#sidebar .side-menu.top li a');

allSideMenu.forEach(item => {
    const li = item.parentElement;

    item.addEventListener('click', function () {
        allSideMenu.forEach(i => {
            i.parentElement.classList.remove('active');
        })
        li.classList.add('active');
    })
});

// TOGGLE SIDEBAR
const menuBar = document.querySelector('#content nav .bx.bx-menu');
const sidebar = document.getElementById('sidebar');

// Sidebar toggle işlemi
menuBar.addEventListener('click', function () {
    sidebar.classList.toggle('hide');
});

// Sayfa yüklendiğinde ve boyut değişimlerinde sidebar durumunu ayarlama
function adjustSidebar() {
    if (window.innerWidth <= 576) {
        sidebar.classList.add('hide');  // 576px ve altı için sidebar gizli
        sidebar.classList.remove('show');
    } else {
        sidebar.classList.remove('hide');  // 576px'den büyükse sidebar görünür
        sidebar.classList.add('show');
    }
}

// Sayfa yüklendiğinde ve pencere boyutu değiştiğinde sidebar durumunu ayarlama
window.addEventListener('load', adjustSidebar);
window.addEventListener('resize', adjustSidebar);

// Arama butonunu toggle etme
const searchButton = document.querySelector('#content nav form .form-input button');
const searchButtonIcon = document.querySelector('#content nav form .form-input button .bx');
const searchForm = document.querySelector('#content nav form');

searchButton.addEventListener('click', function (e) {
    if (window.innerWidth < 768) {
        e.preventDefault();
        searchForm.classList.toggle('show');
        if (searchForm.classList.contains('show')) {
            searchButtonIcon.classList.replace('bx-search', 'bx-x');
        } else {
            searchButtonIcon.classList.replace('bx-x', 'bx-search');
        }
    }
})

// Dark Mode Switch
const switchMode = document.getElementById('switch-mode');

switchMode.addEventListener('change', function () {
    if (this.checked) {
        document.body.classList.add('dark');
    } else {
        document.body.classList.remove('dark');
    }
})

// Notification Menu Toggle
document.querySelector('.notification').addEventListener('click', function () {
    document.querySelector('.notification-menu').classList.toggle('show');
    document.querySelector('.profile-menu').classList.remove('show'); // Close profile menu if open
});

// Profile Menu Toggle
document.querySelector('.profile').addEventListener('click', function () {
    document.querySelector('.profile-menu').classList.toggle('show');
    document.querySelector('.notification-menu').classList.remove('show'); // Close notification menu if open
});

// Close menus if clicked outside
window.addEventListener('click', function (e) {
    if (!e.target.closest('.notification') && !e.target.closest('.profile')) {
        document.querySelector('.notification-menu').classList.remove('show');
        document.querySelector('.profile-menu').classList.remove('show');
    }
});

// Menülerin açılıp kapanması için fonksiyon
    function toggleMenu(menuId) {
      var menu = document.getElementById(menuId);
      var allMenus = document.querySelectorAll('.menu');

      // Diğer tüm menüleri kapat
      allMenus.forEach(function(m) {
        if (m !== menu) {
          m.style.display = 'none';
        }
      });

      // Tıklanan menü varsa aç, yoksa kapat
      if (menu.style.display === 'none' || menu.style.display === '') {
        menu.style.display = 'block';
      } else {
        menu.style.display = 'none';
      }
    }

    // Başlangıçta tüm menüleri kapalı tut
    document.addEventListener("DOMContentLoaded", function() {
      var allMenus = document.querySelectorAll('.menu');
      allMenus.forEach(function(menu) {
        menu.style.display = 'none';
      });
    });

(function(){
	const toggle = document.getElementById('chatbotToggle');
	const panel = document.getElementById('chatbotPanel');
	const closeBtn = document.getElementById('chatbotClose');
	const clearBtn = document.getElementById('chatbotClear');
	const form = document.getElementById('chatbotForm');
	const input = document.getElementById('chatbotInput');
	const msgs = document.getElementById('chatbotMessages');
	const badge = document.getElementById('chatbotBadge');

	// If widget elements are missing, skip binding to avoid runtime errors
	if (!toggle || !panel || !form || !input || !msgs) return;

	// Clear chat history
	function clearMessages() {
		msgs.innerHTML = '';
		// show a short confirmation from the bot
		appendMessage('Chat cleared.', 'bot');
	}
	if (clearBtn) {
		clearBtn.addEventListener('click', function (e) {
			e.stopPropagation();
			clearMessages();
		});
	}

	function openPanel() {
		panel.classList.add('show');
		document.getElementById('chatbotWrap').setAttribute('aria-hidden','false');
		if (badge) badge.hidden = true;
		input.focus();
		// Hide floating icon to avoid overlap with the popup
		toggle.style.display = 'none';
	}
	function closePanel() {
		panel.classList.remove('show');
		document.getElementById('chatbotWrap').setAttribute('aria-hidden','true');
		// Restore floating icon
		toggle.style.display = '';
	}
	toggle.addEventListener('click', () => {
		if (panel.classList.contains('show')) closePanel(); else openPanel();
	});
	if (closeBtn) closeBtn.addEventListener('click', closePanel);

	function appendMessage(text, who='bot') {
		const el = document.createElement('div');
		el.className = who === 'bot' ? 'bot-message' : 'user-message';
		el.textContent = text;
		msgs.appendChild(el);
		msgs.scrollTop = msgs.scrollHeight;
	}

	function isGreeting(text) {
		return /\b(hi|hello|hey|good morning|good afternoon|good evening)\b/i.test(text);
	}
	function wantsTime(text) {
		return /\b(time|current time|what time)\b/i.test(text);
	}
	// Allow safe math chars: digits, operators, decimals, parentheses, spaces, percent, ^ for pow
	function isMathExpression(text) {
		const cleaned = text.replace(/[a-zA-Z?,!]/g,'').trim();
		return cleaned.length > 0 && /^[0-9+\-*/().%\s^]+$/.test(cleaned);
	}
	function evaluateMath(expr) {
		// Convert ^ to ** for exponent if provided
		const safe = expr.replace(/\^/g, '**');
		// final safety check: only allowed chars (digits, operators, parentheses, dot, percent, whitespace, *)
		if (!/^[0-9+\-*/().%\s*]+$/.test(safe)) throw new Error('Invalid characters');
		// eslint-disable-next-line no-new-func
		const fn = new Function('return (' + safe + ')');
		return fn();
	}

	function botReply(text) {
		const t = text.trim();
		if (!t) {
			appendMessage("Please say something.");
			return;
		}
		if (isGreeting(t)) {
			appendMessage("Hello! How can I help you today?");
			return;
		}
		if (wantsTime(t)) {
			const now = new Date();
			appendMessage("Current time: " + now.toLocaleTimeString());
			return;
		}
		if (isMathExpression(t)) {
			try {
				const result = evaluateMath(t);
				appendMessage(String(result));
			} catch (err) {
				appendMessage("I couldn't compute that. Try a simpler expression like 12 / 4 or 2*(3+5).");
			}
			return;
		}
		appendMessage("Sorry, I can greet, compute basic math, or tell the current time. Try: 'hi', 'what's the time', or '2+2'.");
	}

	// Handle form submit / Enter
	form.addEventListener('submit', (e) => {
		e.preventDefault();
		const value = input.value.trim();
		if (!value) return;
		appendMessage(value, 'user');
		input.value = '';
		setTimeout(() => botReply(value), 300);
	});

	// Hide badge initially if panel is closed
	if (badge) badge.hidden = !panel.classList.contains('show');
})();