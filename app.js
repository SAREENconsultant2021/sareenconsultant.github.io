// Sareen Consultant Application JavaScript

class SareenConsultant {
  constructor() {
    this.currentPage = 'home';
    this.isLoggedIn = false;
    this.userInfo = {
      name: '',
      mobile: ''
    };

    this.init();
  }

  init() {
    this.setupEventListeners();
    this.showPage('home');
  }

  setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = e.target.dataset.page;
        this.showPage(page);
        this.updateActiveNavLink(e.target);
      });
    });

    // Homepage buttons
    document.getElementById('getExpertHelpBtn')?.addEventListener('click', () => this.showPage('expert-help'));
    document.getElementById('viewPricingBtn')?.addEventListener('click', () => this.showPage('pricing'));

    // Login modal
    document.getElementById('loginBtn')?.addEventListener('click', () => this.showModal('loginModal'));

    // Modal handling
    document.querySelectorAll('.modal-close').forEach(btn => {
      btn.addEventListener('click', (e) => this.hideModal(e.target.closest('.modal').id));
    });

    // Form submissions
    document.getElementById('loginForm')?.addEventListener('submit', (e) => this.handleLogin(e));
    document.getElementById('expertHelpForm')?.addEventListener('submit', (e) => this.handleExpertHelp(e));

    // Calculator buttons
    document.getElementById('calculateTaxBtn')?.addEventListener('click', () => this.calculateTax());
    document.getElementById('calculateGSTBtn')?.addEventListener('click', () => this.calculateGST());
    document.getElementById('calculateEMIBtn')?.addEventListener('click', () => this.calculateEMI());
    document.getElementById('calculateSIPBtn')?.addEventListener('click', () => this.calculateSIP());
  }

  showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
      page.classList.remove('active');
    });

    // Show target page
    const targetPage = document.getElementById(`${pageId}-page`);
    if (targetPage) {
      targetPage.classList.add('active');
      this.currentPage = pageId;
    }
  }

  updateActiveNavLink(activeLink) {
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
    });
    activeLink.classList.add('active');
  }

  showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('active');
    }
  }

  hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('active');
    }
  }

  handleLogin(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const mobile = formData.get('mobile');
    const name = formData.get('name');

    if (mobile && name) {
      // Simulate OTP verification
      alert('OTP sent to your mobile number. Login successful!');
      this.userInfo.mobile = mobile;
      this.userInfo.name = name;
      this.isLoggedIn = true;
      this.hideModal('loginModal');
      this.updateLoginState();
    }
  }

  updateLoginState() {
    const loginBtn = document.getElementById('loginBtn');
    if (this.isLoggedIn && loginBtn) {
      loginBtn.textContent = 'Logout';
      loginBtn.onclick = () => this.logout();
    }
  }

  logout() {
    this.isLoggedIn = false;
    this.userInfo = { name: '', mobile: '' };
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
      loginBtn.textContent = 'Login';
      loginBtn.onclick = () => this.showModal('loginModal');
    }
  }

  handleExpertHelp(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const mobile = formData.get('mobile');
    const email = formData.get('email');
    const service = formData.get('service');
    const details = formData.get('details');

    // Simulate email notification to sareenconsultant@gmail.com
    console.log('Email sent to sareenconsultant@gmail.com:', {
      name,
      mobile,
      email,
      service,
      details,
      timestamp: new Date().toISOString()
    });

    alert(`Thank you ${name}! Your request for ${service} has been sent. We will contact you at ${mobile} soon.`);
    e.target.reset();
  }

  // Calculator functions
  calculateTax() {
    const income = parseFloat(document.getElementById('taxIncome')?.value || 0);
    const deductions = parseFloat(document.getElementById('taxDeductions')?.value || 0);
    const regime = document.getElementById('taxRegime')?.value || 'old';

    if (income <= 0) {
      document.getElementById('taxResult').innerHTML = '<p class="text-muted">Please enter a valid income amount</p>';
      return;
    }

    let taxableIncome = regime === 'old' ? income - deductions : income;
    let tax = 0;

    if (regime === 'old') {
      // Old regime tax slabs
      if (taxableIncome > 250000) tax += Math.min(taxableIncome - 250000, 250000) * 0.05;
      if (taxableIncome > 500000) tax += Math.min(taxableIncome - 500000, 500000) * 0.20;
      if (taxableIncome > 1000000) tax += (taxableIncome - 1000000) * 0.30;
    } else {
      // New regime tax slabs
      if (taxableIncome > 300000) tax += Math.min(taxableIncome - 300000, 300000) * 0.05;
      if (taxableIncome > 600000) tax += Math.min(taxableIncome - 600000, 300000) * 0.10;
      if (taxableIncome > 900000) tax += Math.min(taxableIncome - 900000, 300000) * 0.15;
      if (taxableIncome > 1200000) tax += Math.min(taxableIncome - 1200000, 300000) * 0.20;
      if (taxableIncome > 1500000) tax += (taxableIncome - 1500000) * 0.30;
    }

    // Add cess 4%
    tax += tax * 0.04;

    document.getElementById('taxResult').innerHTML = `
      <div class="result-item">
        <span class="result-label">Annual Income:</span>
        <span class="result-value">₹${income.toLocaleString()}</span>
      </div>
      <div class="result-item">
        <span class="result-label">Deductions (${regime === 'old' ? 'Applied' : 'Not Applied'}):</span>
        <span class="result-value">₹${regime === 'old' ? deductions.toLocaleString() : '0'}</span>
      </div>
      <div class="result-item">
        <span class="result-label">Taxable Income:</span>
        <span class="result-value">₹${taxableIncome.toLocaleString()}</span>
      </div>
      <div class="result-item">
        <span class="result-label">Tax Liability (${regime === 'old' ? 'Old' : 'New'} Regime):</span>
        <span class="result-value">₹${Math.round(tax).toLocaleString()}</span>
      </div>
    `;
  }

  calculateGST() {
    const amount = parseFloat(document.getElementById('gstAmount')?.value || 0);
    const gstRate = parseFloat(document.getElementById('gstRate')?.value || 18);
    const isInclusive = document.getElementById('gstInclusive')?.checked || false;
    const isInterstate = document.getElementById('gstInterstate')?.checked || false;

    if (amount <= 0) {
      document.getElementById('gstResult').innerHTML = '<p class="text-muted">Please enter a valid amount</p>';
      return;
    }

    let baseAmount, gstAmount, totalAmount;

    if (isInclusive) {
      totalAmount = amount;
      gstAmount = amount * gstRate / (100 + gstRate);
      baseAmount = amount - gstAmount;
    } else {
      baseAmount = amount;
      gstAmount = amount * gstRate / 100;
      totalAmount = amount + gstAmount;
    }

    let breakdown = {};
    if (isInterstate) {
      breakdown.igst = gstAmount;
      breakdown.cgst = 0;
      breakdown.sgst = 0;
    } else {
      breakdown.igst = 0;
      breakdown.cgst = gstAmount / 2;
      breakdown.sgst = gstAmount / 2;
    }

    document.getElementById('gstResult').innerHTML = `
      <div class="result-item">
        <span class="result-label">Base Amount:</span>
        <span class="result-value">₹${baseAmount.toFixed(2)}</span>
      </div>
      <div class="result-item">
        <span class="result-label">GST Amount (${gstRate}%):</span>
        <span class="result-value">₹${gstAmount.toFixed(2)}</span>
      </div>
      <div class="result-item">
        <span class="result-label">${isInterstate ? 'IGST' : 'CGST'}:</span>
        <span class="result-value">₹${isInterstate ? breakdown.igst.toFixed(2) : breakdown.cgst.toFixed(2)}</span>
      </div>
      ${!isInterstate ? `
      <div class="result-item">
        <span class="result-label">SGST:</span>
        <span class="result-value">₹${breakdown.sgst.toFixed(2)}</span>
      </div>
      ` : ''}
      <div class="result-item">
        <span class="result-label">Total Amount:</span>
        <span class="result-value">₹${totalAmount.toFixed(2)}</span>
      </div>
    `;
  }

  calculateEMI() {
    const principal = parseFloat(document.getElementById('loanPrincipal')?.value || 0);
    const annualRate = parseFloat(document.getElementById('loanRate')?.value || 0);
    const years = parseFloat(document.getElementById('loanTenure')?.value || 0);

    if (principal <= 0 || annualRate <= 0 || years <= 0) {
      document.getElementById('emiResult').innerHTML = '<p class="text-muted">Please enter valid loan details</p>';
      return;
    }

    const monthlyRate = annualRate / 12 / 100;
    const numberOfMonths = years * 12;

    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfMonths)) / 
                (Math.pow(1 + monthlyRate, numberOfMonths) - 1);

    const totalPayment = emi * numberOfMonths;
    const totalInterest = totalPayment - principal;

    document.getElementById('emiResult').innerHTML = `
      <div class="result-item">
        <span class="result-label">Loan Amount:</span>
        <span class="result-value">₹${principal.toLocaleString()}</span>
      </div>
      <div class="result-item">
        <span class="result-label">Interest Rate:</span>
        <span class="result-value">${annualRate}% per annum</span>
      </div>
      <div class="result-item">
        <span class="result-label">Loan Tenure:</span>
        <span class="result-value">${years} years (${numberOfMonths} months)</span>
      </div>
      <div class="result-item">
        <span class="result-label">Monthly EMI:</span>
        <span class="result-value">₹${Math.round(emi).toLocaleString()}</span>
      </div>
      <div class="result-item">
        <span class="result-label">Total Interest:</span>
        <span class="result-value">₹${Math.round(totalInterest).toLocaleString()}</span>
      </div>
      <div class="result-item">
        <span class="result-label">Total Payment:</span>
        <span class="result-value">₹${Math.round(totalPayment).toLocaleString()}</span>
      </div>
    `;
  }

  calculateSIP() {
    const monthlyInvestment = parseFloat(document.getElementById('sipAmount')?.value || 0);
    const expectedReturn = parseFloat(document.getElementById('sipReturn')?.value || 0);
    const years = parseFloat(document.getElementById('sipTenure')?.value || 0);

    if (monthlyInvestment <= 0 || expectedReturn <= 0 || years <= 0) {
      document.getElementById('sipResult').innerHTML = '<p class="text-muted">Please enter valid SIP details</p>';
      return;
    }

    const monthlyRate = expectedReturn / 12 / 100;
    const numberOfMonths = years * 12;

    const maturityAmount = monthlyInvestment * 
        ((Math.pow(1 + monthlyRate, numberOfMonths) - 1) / monthlyRate) * 
        (1 + monthlyRate);

    const totalInvested = monthlyInvestment * numberOfMonths;
    const estimatedGains = maturityAmount - totalInvested;

    document.getElementById('sipResult').innerHTML = `
      <div class="result-item">
        <span class="result-label">Monthly Investment:</span>
        <span class="result-value">₹${monthlyInvestment.toLocaleString()}</span>
      </div>
      <div class="result-item">
        <span class="result-label">Expected Return:</span>
        <span class="result-value">${expectedReturn}% per annum</span>
      </div>
      <div class="result-item">
        <span class="result-label">Investment Period:</span>
        <span class="result-value">${years} years (${numberOfMonths} months)</span>
      </div>
      <div class="result-item">
        <span class="result-label">Total Invested:</span>
        <span class="result-value">₹${totalInvested.toLocaleString()}</span>
      </div>
      <div class="result-item">
        <span class="result-label">Estimated Gains:</span>
        <span class="result-value">₹${Math.round(estimatedGains).toLocaleString()}</span>
      </div>
      <div class="result-item">
        <span class="result-label">Maturity Amount:</span>
        <span class="result-value">₹${Math.round(maturityAmount).toLocaleString()}</span>
      </div>
    `;
  }
}

// Initialize the application
const app = new SareenConsultant();

// Click outside modal to close
window.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal')) {
    e.target.classList.remove('active');
  }
});