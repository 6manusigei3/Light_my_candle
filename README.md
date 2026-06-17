# Light_My_Candle - Technical Documentation

## Project Overview

**Light_My_Candle** is a client-side OSINT (Open Source Intelligence) toolkit portal built with vanilla HTML, CSS, and JavaScript. The application provides a centralized hub for cybersecurity researchers to access curated external OSINT tools across multiple categories including email investigation, social media tracking, domain/IP analysis, phone lookup, image reverse search, and general intelligence gathering.

---

## Architecture & Technology Stack

### Technology Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Backend**: Express.js (Node.js) - for download functionality
- **Data Storage**: Browser LocalStorage API
- **Responsive Design**: CSS Grid, Flexbox

### Project Structure
```
Light_my_candle/
├── index.html                 # Main landing page
├── main.js                    # Core DOM manipulation & event handling
├── style.css                  # Global styling & theme variables
├── password-strength.html     # Password checker utility page
├── password-strength.js       # Password validation logic
├── password-strength.css      # Password checker styling
├── scripts/
│   └── theme-toggle.js       # Dark/Light theme toggle
├── styles/
│   └── themes.css            # CSS custom properties for themes
├── [category].html           # Tool category pages (email, social, domain, etc.)
└── readme.md                 # This documentation
```

---

## Core JavaScript Implementation

### 1. **main.js** - Primary DOM & Event Handler

#### Purpose
Manages search functionality, event handling for tool cards, and interactive user feedback.

#### DOM Manipulation Techniques Used

**a) Element Selection & Querying**
```javascript
const searchBar = document.getElementById('searchBar');
document.querySelectorAll('.tool-card')
```
- Uses `getElementById()` for single element selection by ID
- Uses `querySelectorAll()` to select multiple elements by CSS class selector
- Implements defensive programming with null checks

**b) Style Manipulation**
```javascript
card.style.display = text.includes(query) ? '' : 'none';
card.style.cursor = 'pointer';
card.style.transform = 'scale(1.05)';
card.style.transition = 'transform 0.3s ease';
```
- Direct DOM style property modification to hide/show elements
- CSS transforms for smooth hover animations
- Inline transition effects for UX enhancement

#### Event Handling Architecture

**DOMContentLoaded Event**
```javascript
document.addEventListener('DOMContentLoaded', function () { ... })
```
- Ensures all DOM elements are loaded before script execution
- Prevents "undefined element" errors
- Critical for code reliability and timing

**Input Event Listener** (Real-time Search)
```javascript
searchBar.addEventListener('input', function () {
  const query = this.value.toLowerCase();
  document.querySelectorAll('.tool-card').forEach(card => {
    const text = card.textContent.toLowerCase();
    card.style.display = text.includes(query) ? '' : 'none';
  });
});
```
- Fires on every keystroke in search bar
- Uses `forEach()` to iterate through all `.tool-card` elements
- Filters cards dynamically by checking `textContent` against query
- Case-insensitive matching with `toLowerCase()`
- Time complexity: O(n) where n = number of cards

**Click Event Listener with Alert Pop-up**
```javascript
card.addEventListener('click', function () {
  const cardTitle = this.querySelector('h3').textContent;
  alert(`You clicked on: ${cardTitle}\n\nThis tool helps with OSINT investigations!`);
});
```
- Attaches click handler to each tool card
- Uses `querySelector()` to find child h3 element
- Triggers `alert()` pop-up with tool name
- Demonstrates DOM traversal (parent → child)

**Hover Effects with Multiple Listeners**
```javascript
card.addEventListener('mouseover', function () {
  this.style.transform = 'scale(1.05)';
  this.style.transition = 'transform 0.3s ease';
});

card.addEventListener('mouseout', function () {
  this.style.transform = 'scale(1)';
});
```
- `mouseover` event: Scales element 5% larger
- `mouseout` event: Resets to original scale
- Creates smooth visual feedback on hover

**Page Unload Prevention (beforeunload Event)**
```javascript
window.addEventListener('beforeunload', function (e) {
  if (searchBar.value.length > 0) {
    e.preventDefault();
    e.returnValue = '';
    return '';
  }
});
```
- Prevents accidental navigation if user has typed in search
- Triggers browser confirmation dialog: "Leave site?"
- Only activates when search field has content

#### Code Flow Diagram
```
User Opens Page
        ↓
DOMContentLoaded Event Fires
        ↓
Get searchBar element (getElementById)
Get all tool-cards (querySelectorAll)
        ↓
Attach Event Listeners:
  ├─ input → Filter & Hide/Show Cards
  ├─ click → Show Alert Pop-up
  ├─ mouseover → Scale Transform
  ├─ mouseout → Reset Transform
  └─ beforeunload → Confirm Exit

User Interaction → Events Trigger → DOM Updates
```

---

### 2. **password-strength.js** - Form Validation & Interactive Feedback

#### Purpose
Real-time password strength assessment with visual feedback, user confirmations, and persistent storage.

#### DOM Elements & Selection
```javascript
const passwordInput = document.getElementById('password');
const strengthFill = document.getElementById('strengthFill');
const strengthText = document.getElementById('strengthText');
const togglePasswordBtn = document.getElementById('togglePassword');
const lengthReq = document.getElementById('lengthReq');
const uppercaseReq = document.getElementById('uppercaseReq');
const numberReq = document.getElementById('numberReq');
const symbolReq = document.getElementById('symbolReq');
```
- Gets references to all required form elements at script initialization
- Stores in constants to avoid repeated DOM queries (optimization)

#### Input Event Handler - Real-time Validation
```javascript
passwordInput.addEventListener('input', (e) => {
  checkStrength(e.target.value);
});
```
- `input` event fires on every character typed
- `e.target.value` gets current input value
- Calls validation function for immediate feedback

#### Password Strength Algorithm
```javascript
function checkStrength(password) {
  let score = 0;
  
  const meetsLength = password.length >= 8;
  const meetsUppercase = /[A-Z]/.test(password);
  const meetsNumber = /[0-9]/.test(password);
  const meetsSymbol = /[^A-Za-z0-9]/.test(password);
  
  // Update visual indicators
  lengthReq.className = meetsLength ? 'valid' : 'invalid';
  uppercaseReq.className = meetsUppercase ? 'valid' : 'invalid';
  numberReq.className = meetsNumber ? 'valid' : 'invalid';
  symbolReq.className = meetsSymbol ? 'valid' : 'invalid';
  
  // Calculate score
  if (meetsLength) score++;
  if (meetsUppercase) score++;
  if (meetsNumber) score++;
  if (meetsSymbol) score++;
  
  // ... visual feedback logic
}
```

**Regular Expressions Explained**
- `/[A-Z]/` - Matches at least one uppercase letter
- `/[0-9]/` - Matches at least one digit
- `/[^A-Za-z0-9]/` - Matches any special character (NOT alphanumeric)
- `.test()` - Returns boolean (true/false)

**DOM Manipulation for Visual Feedback**
```javascript
lengthReq.className = meetsLength ? 'valid' : 'invalid';
strengthFill.style.width = width;
strengthFill.style.background = color;
strengthText.textContent = password.length === 0 ? '' : strength;
```
- Dynamically toggles CSS classes for styling
- Updates progress bar width as percentage
- Changes bar color based on strength
- Updates text display in real-time

#### Password Toggle Feature (Confirm Pop-up)
```javascript
togglePasswordBtn.addEventListener('click', () => {
  const type = passwordInput.getAttribute('type');
  if (type === 'password') {
    passwordInput.setAttribute('type', 'text');
    togglePasswordBtn.textContent = 'Hide';
    confirm('Are you sure you want to reveal your password?');
  } else {
    passwordInput.setAttribute('type', 'password');
    togglePasswordBtn.textContent = 'Show';
  }
});
```
- `getAttribute('type')` - Gets current input type
- `setAttribute('type', 'text')` - Changes to visible text
- `confirm()` - Shows browser dialog asking user confirmation
- `textContent` - Updates button label dynamically

#### Form Submit with Multiple Pop-ups
```javascript
form.addEventListener('submit', function (e) {
  e.preventDefault();
  
  if (password.length === 0) {
    alert('Please enter a password to check');
    return;
  }
  
  const userConfirm = confirm(`Password strength: ${strengthText.textContent}\n\nUse this password?`);
  if (userConfirm) {
    alert('Password accepted!');
    form.reset();
    // DOM cleanup...
  }
});
```
- `e.preventDefault()` - Stops form submission to server
- Sequential pop-ups: `alert()` → `confirm()`
- Conditional logic based on user response
- `form.reset()` - Clears all form fields
- DOM state reset with style manipulation

#### Password Hint Feature (Prompt Pop-up)
```javascript
const hint = prompt('Enter a password hint:');
if (hint !== null && hint.length > 0) {
  localStorage.setItem('passwordHint', hint);
  alert(`Hint saved: "${hint}"`);
  
  const hintDisplay = document.getElementById('hintDisplay') || 
                     document.createElement('div');
  hintDisplay.id = 'hintDisplay';
  hintDisplay.textContent = '✓ Hint saved';
  hintDisplay.style.color = 'green';
  
  if (!document.getElementById('hintDisplay')) {
    form.appendChild(hintDisplay);
  }
}
```

**Key Concepts**
- `prompt()` - Browser dialog for user text input (returns string or null)
- `localStorage.setItem()` - Persists data in browser storage
- `document.createElement('div')` - Creates new DOM element programmatically
- `appendChild()` - Adds element as child to parent
- Check for existing element before re-creating (prevents duplicates)

---

### 3. **scripts/theme-toggle.js** - Theme Management & LocalStorage

#### Purpose
Implements dark/light theme switching with persistent user preference storage.

#### Browser Preference Detection
```javascript
const toggleBtn = document.getElementById('theme-toggle');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
```
- `window.matchMedia()` - Checks system color scheme preference
- Respects OS-level dark mode settings
- Fallback to detect user's system preference

#### Theme Setting Function
```javascript
function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  toggleBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
}
```
- `document.documentElement` - Gets `<html>` root element
- `setAttribute('data-theme', theme)` - Sets custom data attribute
- Used by CSS: `html[data-theme="dark"]` selectors
- `localStorage.setItem()` - Saves preference permanently
- Updates button emoji based on current theme

#### Toggle Click Handler with Confirmation
```javascript
toggleBtn.addEventListener('click', function () {
  const current = document.documentElement.getAttribute('data-theme') || 
                 (prefersDark ? 'dark' : 'light');
  const newTheme = current === 'dark' ? 'light' : 'dark';
  
  const userConfirm = confirm(`Switch to ${newTheme} mode?`);
  if (userConfirm) {
    toggleTheme();
  }
});
```
- `getAttribute('data-theme')` - Reads current theme value
- Logical OR (`||`) - Uses system preference if attribute not set
- `confirm()` - Asks user before switching
- Only applies change if user confirms

#### Theme Persistence on Page Load
```javascript
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  setTheme(savedTheme);
} else {
  setTheme(prefersDark ? 'dark' : 'light');
}
```
- Checks if user has previously selected a theme
- Restores user's preference on page reload
- Falls back to system preference if no saved choice

#### CSS Custom Properties Integration
```css
html[data-theme="dark"] {
  --bg-color: #1a1a1a;
  --text-color: #ffffff;
  --card-bg: #2d2d2d;
}

html[data-theme="light"] {
  --bg-color: #ffffff;
  --text-color: #000000;
  --card-bg: #f5f5f5;
}
```
- CSS variables update based on `data-theme` attribute
- Entire site color scheme changes with single DOM change
- Efficient and maintainable theming solution

---

### 4. **expresspractice/index.html** - Inline JavaScript

#### Purpose
Download button enhancement with multiple event types and keyboard support.

#### Event Listeners Implementation
```javascript
const downloadBtn = document.getElementById('downloadBtn');

downloadBtn.addEventListener('click', function() {
  const confirmed = confirm('Do you want to proceed to the download page?');
  if (confirmed) {
    window.location.href = '/download';
  }
});
```
- `click` event with `confirm()` pop-up
- `window.location.href` - Navigates to URL
- Conditional navigation based on user response

#### Hover Effects with DOM Manipulation
```javascript
downloadBtn.addEventListener('mouseover', function() {
  this.style.backgroundColor = '#0056b3';
  this.style.transform = 'scale(1.1)';
  this.style.transition = 'all 0.3s ease';
});

downloadBtn.addEventListener('mouseout', function() {
  this.style.backgroundColor = '';
  this.style.transform = 'scale(1)';
});
```
- `mouseover` - Enhances button on hover
- `mouseout` - Returns to original state
- Dynamic inline style application
- CSS transitions for smooth animations

#### Keyboard Event Support
```javascript
document.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    const confirmed = confirm('Download file with Enter key?');
    if (confirmed) {
      window.location.href = '/download';
    }
  }
});
```
- `keydown` event on entire document
- `event.key === 'Enter'` - Checks for specific key
- Improves accessibility and usability
- Allows Enter key to trigger download

---

## Pop-ups & User Confirmations

### Types Used

#### 1. **alert()** - One-way Information
```javascript
alert('You clicked on: Card Title\nThis tool helps with OSINT investigations!');
```
- Shows message with OK button only
- Blocks execution until user responds
- Used for confirmations and notifications

#### 2. **confirm()** - Yes/No Decision
```javascript
const userConfirm = confirm('Switch to dark mode?');
if (userConfirm) {
  // Execute action
}
```
- Returns `true` if OK, `false` if Cancel
- Conditional logic based on response
- Used for destructive actions (navigation, theme change)

#### 3. **prompt()** - Text Input
```javascript
const hint = prompt('Enter a password hint:');
if (hint !== null && hint.length > 0) {
  localStorage.setItem('passwordHint', hint);
}
```
- Returns input string or `null` if cancelled
- Used for user data collection
- Stored in localStorage for persistence

---

## DOM Manipulation Patterns

### Pattern 1: Element Selection & Caching
```javascript
// Good: Cache reference once
const elements = document.querySelectorAll('.tool-card');
elements.forEach(el => { /* use el */ });

// Avoid: Repeated DOM queries
for (let i = 0; i < 10; i++) {
  document.querySelectorAll('.tool-card');
}
```
- Reduces DOM query overhead
- Improves performance

### Pattern 2: Event Delegation
```javascript
toolCards.forEach((card, index) => {
  card.addEventListener('click', function () { ... });
});
```
- Could be optimized with single listener on parent
- Current approach: explicit per-element listeners

### Pattern 3: Conditional DOM Updates
```javascript
const hintDisplay = document.getElementById('hintDisplay') || 
                   document.createElement('div');
if (!document.getElementById('hintDisplay')) {
  form.appendChild(hintDisplay);
}
```
- Checks existence before creating
- Prevents duplicate elements
- Updates or creates as needed

### Pattern 4: Style Manipulation
```javascript
element.style.property = value;  // Inline styles
element.className = 'classname'; // CSS classes
element.setAttribute('attr', val); // Custom attributes
```
- Direct style manipulation for dynamic changes
- Class manipulation for predefined styles
- Attribute manipulation for semantic HTML

---

## Data Flow & State Management

### LocalStorage Integration
```
User Input → Form Submission → confirm() → localStorage.setItem() → 
  → Page Reload → localStorage.getItem() → Restore State
```

### Event Chain Example: Search
```
User Types in Search Bar
  ↓
'input' Event Fires
  ↓
Get query string: this.value.toLowerCase()
  ↓
forEach() through all .tool-card elements
  ↓
Check if card text includes query
  ↓
Set display property: 'none' or ''
  ↓
DOM Re-renders (browser reflow)
  ↓
User sees filtered results
```

---

## Performance Considerations

### Optimizations Used
1. **Element Caching** - Store references to frequently accessed elements
2. **Event Delegation** - Single listener per card instead of many
3. **CSS Transitions** - Use CSS for animations instead of JS loops
4. **localStorage** - Persist data without server requests

### Potential Improvements
```javascript
// Current: Multiple style assignments
card.style.backgroundColor = color;
card.style.width = width;

// Optimized: Single class change
card.className = 'strong-password';
```

---

## Browser API Usage

| API | Method | Purpose |
|-----|--------|---------|
| DOM | `getElementById()` | Select single element by ID |
| DOM | `querySelectorAll()` | Select multiple elements |
| DOM | `createElement()` | Create new DOM element |
| DOM | `appendChild()` | Add child element |
| DOM | `addEventListener()` | Attach event handlers |
| DOM | `getAttribute()` / `setAttribute()` | Read/write attributes |
| DOM | `textContent` | Get/set text safely |
| Style | `element.style` | Inline style manipulation |
| Window | `confirm()`, `alert()`, `prompt()` | Browser dialogs |
| Window | `matchMedia()` | Query system preferences |
| Storage | `localStorage.getItem()` / `setItem()` | Persist data |

---

## Security Considerations

### Current Implementation
- ✅ No eval() or dangerous functions
- ✅ Input validation in password checker
- ✅ No sensitive data in localStorage (hints only)
- ✅ No SQL injection risk (client-side only)

### Recommendations for Production
- Sanitize user inputs for XSS prevention
- Use HTTPS for any server communication
- Implement CSP (Content Security Policy) headers
- Never store sensitive passwords in localStorage

---

## Testing Checklist

- [ ] Search functionality filters cards correctly
- [ ] Tool card click triggers alert dialog
- [ ] Hover effects work smoothly on all cards
- [ ] Password strength indicator updates in real-time
- [ ] Regex patterns validate all requirements
- [ ] Theme toggle persists on page reload
- [ ] System preference respected on first visit
- [ ] Download button confirm dialog works
- [ ] Enter key triggers download
- [ ] Password hint saves to localStorage
- [ ] Form reset clears all fields
- [ ] No console errors

---

## Conclusion

Light_My_Candle demonstrates fundamental web development concepts:
- **DOM Manipulation** - Dynamic element selection, style changes, content updates
- **Event Handling** - Multiple event types (click, input, mouseover, keydown, etc.)
- **User Interaction** - Browser dialogs and confirmation flows
- **State Management** - LocalStorage persistence
- **Responsive Design** - CSS Grid/Flexbox layout
- **Progressive Enhancement** - Works with CSS disabled

The codebase follows vanilla JavaScript best practices without external frameworks, making it an excellent educational resource for understanding core web technologies.
