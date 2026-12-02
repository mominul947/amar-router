// Demo voucher registry for UI preview
const DEMO_VOUCHERS = {
  AMAR50: { plan: 'সাপ্তাহিক প্যাক', speed: '১৫ Mbps', duration: '৭ দিন', status: 'সক্রিয় (Valid)' },
  WIFI24: { plan: 'দৈনিক প্যাক', speed: '১০ Mbps', duration: '২৪ ঘণ্টা', status: 'সক্রিয় (Valid)' },
  VIP30: { plan: 'মাসিক প্যাক', speed: '২০ Mbps', duration: '৩০ দিন', status: 'সক্রিয় (Valid)' },
  FREE5: { plan: 'ফ্রি ট্রায়াল', speed: '৫ Mbps', duration: '৫ মিনিট', status: 'সক্রিয় (Valid)' }
};

// Mobile Navigation Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Package Category Tabs
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.tab;
    tabButtons.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    tabPanels.forEach((panel) => panel.classList.remove('active'));

    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    document.getElementById(targetId).classList.add('active');
  });
});

// Interactive Hero Captive Portal Demo
const portalLoginView = document.getElementById('portalLoginView');
const portalConnectedView = document.getElementById('portalConnectedView');
const portalStatusBadge = document.getElementById('portalStatusBadge');
const portalDemoForm = document.getElementById('portalDemoForm');
const portalVoucherInput = document.getElementById('portalVoucherInput');
const portalFeedback = document.getElementById('portalFeedback');
const connectedPlanLabel = document.getElementById('connectedPlanLabel');
const connectedSpeedLabel = document.getElementById('connectedSpeedLabel');
const connectedTimeLabel = document.getElementById('connectedTimeLabel');
const freeTrialBtn = document.getElementById('freeTrialBtn');
const disconnectDemoBtn = document.getElementById('disconnectDemoBtn');

function showConnectedPortal(plan, speed, duration) {
  portalLoginView.classList.add('hidden');
  portalConnectedView.classList.remove('hidden');
  portalStatusBadge.textContent = 'কানেক্টেড';
  portalStatusBadge.classList.add('online');
  connectedPlanLabel.textContent = `প্যাকেজ: ${plan}`;
  connectedSpeedLabel.textContent = speed;
  connectedTimeLabel.textContent = duration;
  portalFeedback.textContent = '';
}

portalDemoForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const code = portalVoucherInput.value.trim().toUpperCase();
  if (!code) {
    portalFeedback.textContent = 'অনুগ্রহ করে একটি ভাউচার কোড লিখুন (যেমন: AMAR50)';
    return;
  }

  const voucher = DEMO_VOUCHERS[code];
  if (voucher) {
    showConnectedPortal(voucher.plan, voucher.speed, voucher.duration);
  } else {
    portalFeedback.textContent = 'ডেমো কোড মেলেনি! AMAR50, WIFI24 বা VIP30 চেষ্টা করুন।';
  }
});

freeTrialBtn.addEventListener('click', () => {
  showConnectedPortal('ফ্রি ওয়াইফাই ট্রায়াল', '৫ Mbps', '৫ মিনিট');
});

disconnectDemoBtn.addEventListener('click', () => {
  portalConnectedView.classList.add('hidden');
  portalLoginView.classList.remove('hidden');
  portalStatusBadge.textContent = 'সংযোগের অপেক্ষায়';
  portalStatusBadge.classList.remove('online');
  portalVoucherInput.value = '';
});

// Mini package quick select inside portal mockup
document.querySelectorAll('.mini-pack').forEach((packBtn) => {
  packBtn.addEventListener('click', () => {
    openBuyModal({
      name: packBtn.dataset.pack,
      price: packBtn.dataset.price,
      speed: '১০–২০ Mbps',
      duration: packBtn.querySelector('span').textContent
    });
  });
});

// Voucher Check Section
const voucherCheckForm = document.getElementById('voucherCheckForm');
const voucherCheckInput = document.getElementById('voucherCheckInput');
const voucherResult = document.getElementById('voucherResult');

function checkVoucherCode(rawCode) {
  const code = rawCode.trim().toUpperCase();
  voucherResult.classList.remove('hidden', 'valid', 'invalid');

  if (!code) {
    voucherResult.classList.add('invalid');
    voucherResult.textContent = 'অনুগ্রহ করে একটি ভাউচার কোড লিখুন।';
    return;
  }

  const info = DEMO_VOUCHERS[code];
  if (info) {
    voucherResult.classList.add('valid');
    voucherResult.innerHTML = `
      <strong>কোড: ${code}</strong> — ${info.status}<br>
      প্যাকেজ: ${info.plan} | স্পিড: ${info.speed} | মেয়াদ: ${info.duration}
    `;
  } else {
    voucherResult.classList.add('invalid');
    voucherResult.textContent = `"${code}" কোডটি পাওয়া যায়নি। ডেমো দেখতে AMAR50, WIFI24 বা VIP30 লিখুন।`;
  }
}

voucherCheckForm.addEventListener('submit', (e) => {
  e.preventDefault();
  checkVoucherCode(voucherCheckInput.value);
});

document.querySelectorAll('.sample-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    voucherCheckInput.value = chip.dataset.code;
    checkVoucherCode(chip.dataset.code);
  });
});

// Purchase Modal Demo
const buyModal = document.getElementById('buyModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalStepSelect = document.getElementById('modalStepSelect');
const modalStepSuccess = document.getElementById('modalStepSuccess');
const modalPackageName = document.getElementById('modalPackageName');
const modalPackageSpeed = document.getElementById('modalPackageSpeed');
const modalPackageDuration = document.getElementById('modalPackageDuration');
const modalPackagePrice = document.getElementById('modalPackagePrice');
const modalPhoneInput = document.getElementById('modalPhoneInput');
const confirmDemoOrderBtn = document.getElementById('confirmDemoOrderBtn');
const generatedVoucherCode = document.getElementById('generatedVoucherCode');
const copyVoucherBtn = document.getElementById('copyVoucherBtn');

function openBuyModal({ name, price, speed, duration }) {
  modalPackageName.textContent = name;
  modalPackageSpeed.textContent = speed;
  modalPackageDuration.textContent = duration;
  modalPackagePrice.textContent = price;

  modalStepSelect.classList.remove('hidden');
  modalStepSuccess.classList.add('hidden');
  modalPhoneInput.value = '';
  copyVoucherBtn.textContent = 'কোড কপি করুন';
  buyModal.classList.remove('hidden');
}

document.querySelectorAll('.buy-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    openBuyModal({
      name: btn.dataset.package,
      price: btn.dataset.price,
      speed: btn.dataset.speed,
      duration: btn.dataset.duration
    });
  });
});

document.querySelectorAll('.pay-option').forEach((opt) => {
  opt.addEventListener('click', () => {
    document.querySelectorAll('.pay-option').forEach((o) => o.classList.remove('active'));
    opt.classList.add('active');
  });
});

confirmDemoOrderBtn.addEventListener('click', () => {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  const newCode = `AMAR${randomDigits}`;
  DEMO_VOUCHERS[newCode] = {
    plan: modalPackageName.textContent,
    speed: modalPackageSpeed.textContent,
    duration: modalPackageDuration.textContent,
    status: 'সক্রিয় (ডেমো অর্ডার)'
  };
  generatedVoucherCode.textContent = newCode;
  modalStepSelect.classList.add('hidden');
  modalStepSuccess.classList.remove('hidden');
});

copyVoucherBtn.addEventListener('click', async () => {
  const code = generatedVoucherCode.textContent;
  try {
    await navigator.clipboard.writeText(code);
    copyVoucherBtn.textContent = '✓ কপি হয়েছে!';
  } catch {
    copyVoucherBtn.textContent = `কোড: ${code}`;
  }
});

function closeBuyModal() {
  buyModal.classList.add('hidden');
}

closeModalBtn.addEventListener('click', closeBuyModal);
buyModal.addEventListener('click', (e) => {
  if (e.target === buyModal) closeBuyModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !buyModal.classList.contains('hidden')) {
    closeBuyModal();
  }
});

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach((questionBtn) => {
  questionBtn.addEventListener('click', () => {
    const item = questionBtn.closest('.faq-item');
    const isOpen = item.classList.toggle('open');
    questionBtn.setAttribute('aria-expanded', String(isOpen));
  });
});
