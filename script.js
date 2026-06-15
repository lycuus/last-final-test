// PRELOADER dengan animasi loading bar
window.addEventListener('load', () => {
  setTimeout(() => {
    const preloader = document.getElementById('preloader');
    const mainContent = document.getElementById('mainContent');
    preloader.classList.add('hide');
    mainContent.classList.add('visible');
    setTimeout(() => {
      preloader.style.display = 'none';
    }, 600);
  }, 2000); // biar animasi preloader keliatan lebih keren
});

   // MOBILE MENU TOGGLE dengan animasi hamburger yang bagus
    const toggleBtn = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const overlay = document.getElementById('navOverlay');

    function closeMenu() {
        navLinks.classList.remove('active');
        toggleBtn.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
    }

    function openMenu() {
        navLinks.classList.add('active');
        toggleBtn.classList.add('active');
        if (overlay) overlay.classList.add('active');
    }

    if (toggleBtn) {
        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (navLinks.classList.contains('active')) {
                closeMenu();
            } else {
                openMenu();
            }
        });
    }

    // klik overlay -> tutup menu
    if (overlay) {
        overlay.addEventListener('click', closeMenu);
    }

    // klik link menu -> tutup otomatis
    const allLinks = document.querySelectorAll('.nav-links a');
    allLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                closeMenu();
            }
        });
    });

    // saat resize window
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                toggleBtn.classList.remove('active');
            }
            if (overlay && overlay.classList.contains('active')) {
                overlay.classList.remove('active');
            }
        }
    });

// FORM PROJECT BRIEF -> WHATSAPP
const briefForm = document.getElementById('projectBriefForm');
if (briefForm) {
  briefForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('briefName').value;
    const type = document.getElementById('briefType').value;
    const deadline = document.getElementById('briefDeadline').value;
    const desc = document.getElementById('briefDesc').value;
    const message = `Halo JokiLabs,%0A*ORDER BARU*%0ANama: ${name}%0AJenis Tugas: ${type}%0ADeadline: ${deadline}%0ADetail: ${desc}`;
    window.open(`https://wa.me/6285721019517?text=${message}`, '_blank');
  });
}

// STATUS CHECKER DEMO
const checkBtn = document.getElementById('checkStatusBtn');
const orderInput = document.getElementById('orderId');
const resultDiv = document.getElementById('statusResult');

if (checkBtn) {
  checkBtn.addEventListener('click', () => {
    const order = orderInput.value.trim();
    if (order === 'JL-001') {
      resultDiv.innerHTML = '✅ Status: SELESAI. File siap dikirim.';
      resultDiv.classList.remove('hidden');
      resultDiv.style.background = '#d4edda';
    } else if (order === 'JL-002') {
      resultDiv.innerHTML = '⏳ Status: PROSES. Sedang dikerjakan di laboratorium.';
      resultDiv.classList.remove('hidden');
      resultDiv.style.background = '#fff3cd';
    } else if (order !== '') {
      resultDiv.innerHTML = '❌ Order tidak ditemukan. Contoh: JL-001 atau JL-002';
      resultDiv.classList.remove('hidden');
      resultDiv.style.background = '#f8d7da';
    } else {
      resultDiv.classList.add('hidden');
    }
  });
}

// FAQ ACCORDION
const faqButtons = document.querySelectorAll('.faq-question');
faqButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const answer = btn.nextElementSibling;
    answer.classList.toggle('show');
    const icon = btn.querySelector('i');
    if (icon) {
      icon.style.transform = answer.classList.contains('show') ? 'rotate(180deg)' : 'rotate(0)';
      icon.style.transition = 'transform 0.3s';
    }
  });
});

// SMOOTH SCROLL
document.querySelectorAll('.nav-links a, .btn-outline[href="#services"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
      if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
      }
    }
  });
});

// TUTUP MOBILE MENU SAAT KLIK DI LUAR
document.addEventListener('click', (e) => {
  if (navLinks && navLinks.classList.contains('active')) {
    if (!navLinks.contains(e.target) && !toggleBtn.contains(e.target)) {
      navLinks.classList.remove('active');
    }
  }
});

   // copy nomor rekening pakai clipboard API
    document.querySelectorAll('.copy-btn[data-account]').forEach(btn => {
        btn.addEventListener('click', async function() {
            const accountId = this.getAttribute('data-account');
            const accountElement = document.getElementById(accountId);
            if(accountElement) {
                const textToCopy = accountElement.innerText.trim();
                try {
                    await navigator.clipboard.writeText(textToCopy);
                    showToast(`✅ Nomor ${textToCopy} telah disalin!`);
                } catch(err) {
                    // fallback
                    const textarea = document.createElement('textarea');
                    textarea.value = textToCopy;
                    document.body.appendChild(textarea);
                    textarea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textarea);
                    showToast(`✅ Nomor ${textToCopy} disalin (manual)`);
                }
            } else {
                showToast('❌ Gagal menyalin nomor');
            }
        });
    });

    // copy nomor WA
    const copyWaBtn = document.getElementById('copyWaBtn');
    if(copyWaBtn) {
        copyWaBtn.addEventListener('click', async () => {
            const waSpan = document.querySelector('.wa-number');
            if(waSpan) {
                const waNumberRaw = waSpan.innerText.replace(/\D/g, '');
                try {
                    await navigator.clipboard.writeText(waNumberRaw);
                    showToast('📱 Nomor WhatsApp berhasil disalin!');
                } catch(err) {
                    const textarea = document.createElement('textarea');
                    textarea.value = waNumberRaw;
                    document.body.appendChild(textarea);
                    textarea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textarea);
                    showToast('📱 Nomor WA disalin!');
                }
            }
        });
    }