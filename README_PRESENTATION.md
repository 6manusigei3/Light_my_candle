# Light_My_Candle - Project Presentation Guide

## What is Light_My_Candle?

Light_My_Candle is an **OSINT (Open Source Intelligence) Toolkit Portal** - it's a website that helps cybersecurity researchers find and access useful tools for investigating information online. Think of it as a organized hub or library that points users to external tools they can use for various security research tasks.

---

## Main Purpose

The website serves as a **centralized navigation portal** that brings together multiple cybersecurity investigation tools organized by category:

- **Email Tools** - Find tools to check if email addresses have been exposed in data breaches
- **Social Media Tools** - Search for usernames across social platforms
- **Domain & IP Tools** - Investigate who owns a domain or where an IP address is located
- **Phone Lookup Tools** - Find information linked to phone numbers
- **Image Tools** - Do reverse image searches to find where images came from
- **Intelligence Tools** - General purpose intelligence gathering resources
- **Password Strength Checker** - A utility to help users create strong passwords

---

## How the Website Works

### The Main Homepage

When you visit the site, you see the **main landing page** with:

1. **A Navigation Menu** - Links to each category page
2. **A Dark/Light Theme Toggle** - Users can switch between dark mode and light mode
3. **A Search Bar** - You can search for tools by typing (all tools get filtered in real-time)
4. **Tool Cards** - Visual cards showing categories you can click on
5. **A Footer** - Credits and site information

### The Technology

The site is built with **vanilla HTML, CSS, and JavaScript** - meaning we didn't use any heavy frameworks. This makes it:
- Fast and lightweight
- Easy to understand and maintain
- Works well on all browsers
- Loads quickly

---

## Interactive Features We've Added

### 1. **Real-Time Search Bar**

**What it does:** As soon as you type in the search bar, the page automatically filters the tools to show only what you're looking for.

**How it works:**
- When the user types, JavaScript listens for that input
- It takes the text they typed and compares it against all tool names
- Cards that don't match get hidden
- Results appear instantly without refreshing

**Why it's useful:** Users can quickly find tools instead of scrolling through everything.

---

### 2. **Tool Card Click Events**

**What it does:** When you click on a tool card, a popup appears telling you what you clicked on.

**How it works:**
- JavaScript listens for clicks on every card
- When clicked, it gets the name of that tool
- Shows an alert popup with a confirmation message
- The card also grows slightly when you hover over it for visual feedback

**Why it's useful:** Users get confirmation they're about to explore a tool, and the visual effects make the interface feel responsive.

---

### 3. **Dark/Light Theme Toggle**

**What it does:** Users can switch between dark mode and light mode by clicking the moon/sun button in the header.

**How it works:**
- JavaScript detects when the user clicks the theme button
- It checks the current theme (dark or light)
- Switches to the opposite theme
- Saves their choice in browser storage so it remembers next time they visit
- Uses CSS variables to instantly change all colors across the entire site

**Why it's useful:** Users with eye sensitivity prefer dark mode at night and light mode during day. The site respects their preference.

---

### 4. **Password Strength Checker** (Bonus Tool)

This is a special utility page where users can test password strength.

**What it does:**
- User types a password
- Real-time feedback shows if it meets security requirements
- Visual progress bar shows strength level
- Checklist marks off requirements as they're met
- Option to save a password hint for personal use

**How it works:**

The password checker has three main components:

**Component 1: Real-Time Validation**
- JavaScript checks the password as you type (every keystroke)
- It validates against four requirements:
  - At least 8 characters long
  - Contains uppercase letters (A-Z)
  - Contains numbers (0-9)
  - Contains special characters (!@#$, etc.)
- Each requirement shows a checkmark (✓) or X (✗)

**Component 2: Visual Strength Indicator**
- A progress bar fills as the password gets stronger
- Color changes based on strength:
  - Red = Very Weak (25% filled)
  - Orange = Weak (50% filled)
  - Yellow = Medium (75% filled)
  - Green = Strong (100% filled)
- This gives instant visual feedback without reading text

**Component 3: User Confirmations**
- Show/Hide button with a popup asking "Are you sure you want to reveal your password?"
- Validate button shows confirmation dialog
- Hint saver lets users add password reminders
- All actions require user confirmation before proceeding

**Why it's useful:** Users learn what makes a strong password and can test their passwords before using them.

---

## Key JavaScript Concepts We're Using

### 1. **Event Listeners**

An event listener is JavaScript "listening" for something to happen:
- User types something → "input" event
- User clicks something → "click" event  
- User hovers over something → "mouseover" event
- Page loads completely → "DOMContentLoaded" event

When the event happens, JavaScript runs code to respond.

### 2. **DOM Manipulation**

The DOM is the "Document Object Model" - basically the structure of the HTML page. JavaScript can:
- **Get** elements: `document.getElementById('searchBar')` - grabs an element
- **Change** appearance: `card.style.display = 'none'` - hides it
- **Update** text: `element.textContent = 'New text'` - changes what's displayed
- **Modify** classes: `element.className = 'valid'` - applies CSS styles
- **Create** new elements: `document.createElement('div')` - makes new HTML

### 3. **Pop-ups**

JavaScript can show three types of pop-ups:
- **alert()** - Shows message, user clicks OK
- **confirm()** - Shows message with YES/NO, gets true or false response
- **prompt()** - Shows message with text input field, gets user's typed text

We use these to get confirmations before doing important actions.

### 4. **Browser Storage (localStorage)**

This is like a tiny database in the user's browser:
- Save: `localStorage.setItem('theme', 'dark')` - saves a value
- Load: `localStorage.getItem('theme')` - retrieves a value
- It persists even after the browser closes
- We use it to remember if the user prefers dark or light mode

---

## What Makes This Project Educational

As a student project, this demonstrates:

✅ **HTML Fundamentals** - Proper semantic HTML structure
✅ **CSS Styling** - Creating beautiful, responsive designs
✅ **JavaScript Basics** - Events, DOM manipulation, functions
✅ **User Experience** - Making the site interactive and responsive
✅ **Web Concepts** - Understanding how websites respond to user input
✅ **Best Practices** - Clean code, proper naming, organized structure
✅ **Modern Web Features** - Local storage, CSS themes, animations

---

## How Everything Works Together

### Flow 1: User Searches for Tools

```
User Opens Website
    ↓
Page Loads (DOMContentLoaded event fires)
    ↓
JavaScript gets search bar element
    ↓
Waits for user to type...
    ↓
User types in search bar (input event)
    ↓
JavaScript reads what they typed
    ↓
Compares against all tool names
    ↓
Hides tools that don't match
    ↓
User sees filtered results instantly
```

### Flow 2: User Changes Theme

```
User Clicks Theme Button
    ↓
Click event is detected
    ↓
JavaScript checks current theme
    ↓
User sees confirm dialog ("Switch to dark mode?")
    ↓
If they click OK:
  - Theme changes
  - Color scheme updates
  - Saves preference in browser storage
    ↓
If they click Cancel:
  - Nothing happens
    ↓
Next time they visit:
  - Browser loads saved preference
  - Site displays in their chosen theme
```

### Flow 3: User Checks Password Strength

```
User Types Password
    ↓
Input event fires on every keystroke
    ↓
JavaScript checks if password meets requirements:
  - Is it 8+ characters?
  - Has uppercase letters?
  - Has numbers?
  - Has special characters?
    ↓
Updates the checklist (✓ or ✗)
    ↓
Calculates strength score (0-4)
    ↓
Progress bar fills and changes color
    ↓
Displays strength text ("Strong", "Weak", etc)
    ↓
All happens in real-time as user types
```

---

## Design Principles

The site uses a **"Dark Tech" Theme** with cyan accents:
- Dark backgrounds (#0d0d0d, #1a1a1a) - reduces eye strain
- Cyan highlights (#00ffcc) - makes interactive elements stand out
- Monospace fonts - gives a technical, hacker aesthetic
- Smooth animations - makes interactions feel responsive
- Glowing effects - adds visual polish

This theme is appropriate for a cybersecurity toolkit.

---

## Browser Compatibility

The site works on:
- ✅ Chrome, Firefox, Safari, Edge (all modern browsers)
- ✅ Desktop and mobile devices
- ✅ Works with JavaScript enabled (required)
- ✅ Gracefully handles missing features on older browsers

---

## Security Considerations

We've kept security in mind:
- ✅ No sensitive data stored (only theme preference)
- ✅ No eval() or dangerous functions used
- ✅ Input is validated before use (especially passwords)
- ✅ All external links open in new tabs
- ✅ No connection to servers storing passwords

---

## Summary

Light_My_Candle is a practical project that demonstrates:

1. **How websites respond to user input** through event listeners
2. **How JavaScript changes the page** through DOM manipulation  
3. **How to create visual feedback** through animations and styling
4. **How to store user preferences** using browser storage
5. **How to build a professional-looking web interface** with HTML, CSS, and JavaScript

The project is fully functional, educational, and shows a good understanding of front-end web development fundamentals.

---

## Files in This Project

```
Light_my_candle/
├── index.html                    # Main landing page
├── main.js                       # Search and card interactions
├── style.css                     # Main styling for all pages
├── password-strength.html        # Password checker page
├── password-strength.js          # Password validation logic
├── password-strength.css         # Password checker styling
├── scripts/theme-toggle.js       # Dark/light mode switcher
├── styles/themes.css             # CSS color theme definitions
├── [email|social|domain|etc].html # Tool category pages
└── README.md                     # Technical documentation
```

Each file has a specific purpose and works together to create the complete experience.
