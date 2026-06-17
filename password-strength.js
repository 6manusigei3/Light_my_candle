const passwordInput = document.getElementById('password');
const strengthFill = document.getElementById('strengthFill');
const strengthText = document.getElementById('strengthText');
const togglePasswordBtn = document.getElementById('togglePassword');

const lengthReq = document.getElementById('lengthReq');
const uppercaseReq = document.getElementById('uppercaseReq');
const numberReq = document.getElementById('numberReq');
const symbolReq = document.getElementById('symbolReq');

function checkStrength(password) {
  let score = 0;

  // Check requirements
  const meetsLength = password.length >= 8;
  const meetsUppercase = /[A-Z]/.test(password);
  const meetsNumber = /[0-9]/.test(password);
  const meetsSymbol = /[^A-Za-z0-9]/.test(password);

  // Update requirement indicators
  lengthReq.className = meetsLength ? 'valid' : 'invalid';
  uppercaseReq.className = meetsUppercase ? 'valid' : 'invalid';
  numberReq.className = meetsNumber ? 'valid' : 'invalid';
  symbolReq.className = meetsSymbol ? 'valid' : 'invalid';

  // Scoring
  if (meetsLength) score++;
  if (meetsUppercase) score++;
  if (meetsNumber) score++;
  if (meetsSymbol) score++;

  // Visual feedback
  let strength = '';
  let color = '';
  let width = '0%';

  switch (score) {
    case 0:
    case 1:
      strength = 'Very Weak';
      color = '#ff4b47';
      width = '25%';
      break;
    case 2:
      strength = 'Weak';
      color = '#ffa500';
      width = '50%';
      break;
    case 3:
      strength = 'Medium';
      color = '#ffd600';
      width = '75%';
      break;
    case 4:
      strength = 'Strong';
      color = '#388e3c';
      width = '100%';
      break;
  }

  strengthFill.style.width = width;
  strengthFill.style.background = color;
  strengthText.textContent = password.length === 0 ? '' : strength;
}

passwordInput.addEventListener('input', (e) => {
  checkStrength(e.target.value);
});

// Toggle password visibility
togglePasswordBtn.addEventListener('click', () => {
  const type = passwordInput.getAttribute('type');
  if (type === 'password') {
    passwordInput.setAttribute('type', 'text');
    togglePasswordBtn.textContent = 'Hide';
    // Show pop-up when revealing password
    confirm('Are you sure you want to reveal your password?');
  } else {
    passwordInput.setAttribute('type', 'password');
    togglePasswordBtn.textContent = 'Show';
  }
});

// Add form submit event listener
const form = document.querySelector('form');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const password = passwordInput.value;
    if (password.length === 0) {
      alert('Please enter a password to check');
      return;
    }
    const userConfirm = confirm(`Password strength is: ${strengthText.textContent}\n\nDo you want to use this password?`);
    if (userConfirm) {
      alert('Password accepted! (Note: This is a demo - never share real passwords)');
      // Clear form
      form.reset();
      strengthFill.style.width = '0%';
      strengthText.textContent = '';
      document.querySelectorAll('.invalid, .valid').forEach(el => el.className = 'invalid');
    }
  });
}

// Add prompt for password hint
const addHintBtn = document.createElement('button');
addHintBtn.type = 'button';
addHintBtn.textContent = '💾 Add Password Hint';
addHintBtn.style.width = '100%';
addHintBtn.style.marginTop = '1.5em';
addHintBtn.style.padding = '12px 15px';
addHintBtn.style.background = '#00ffcc22';
addHintBtn.style.border = '1px solid #00ffcc44';
addHintBtn.style.borderRadius = '8px';
addHintBtn.style.color = '#00ffcc';
addHintBtn.style.fontWeight = 'bold';
addHintBtn.style.fontSize = '1em';
addHintBtn.style.cursor = 'pointer';
addHintBtn.style.fontFamily = "'Courier New', monospace";
addHintBtn.style.transition = 'all 0.3s ease';
addHintBtn.style.letterSpacing = '0.5px';

addHintBtn.addEventListener('mouseover', function () {
  this.style.background = '#00ffcc44';
  this.style.boxShadow = '0 0 10px rgba(0, 255, 204, 0.2)';
});

addHintBtn.addEventListener('mouseout', function () {
  this.style.background = '#00ffcc22';
  this.style.boxShadow = 'none';
});

addHintBtn.addEventListener('click', function () {
  const hint = prompt('Enter a password hint (for your memory only):');
  if (hint !== null && hint.length > 0) {
    // Store hint in localStorage
    localStorage.setItem('passwordHint', hint);
    alert(`Hint saved: "${hint}"`);
    // Update DOM to show hint status
    let hintDisplay = document.getElementById('hintDisplay');
    if (!hintDisplay) {
      hintDisplay = document.createElement('div');
      hintDisplay.id = 'hintDisplay';
      form.appendChild(hintDisplay);
    }
    hintDisplay.textContent = '✓ Hint saved: ' + hint;
  }
});

form.appendChild(addHintBtn);

// Load hint on page load
window.addEventListener('load', function () {
  const savedHint = localStorage.getItem('passwordHint');
  if (savedHint) {
    const hintDisplay = document.createElement('div');
    hintDisplay.id = 'hintDisplay';
    hintDisplay.textContent = '✓ Hint saved: ' + savedHint;
    form.appendChild(hintDisplay);
  }
});
