document.addEventListener('DOMContentLoaded', function () {
  const searchBar = document.getElementById('searchBar');
  if (!searchBar) return;
  
  // Search functionality
  searchBar.addEventListener('input', function () {
    const query = this.value.toLowerCase();
    document.querySelectorAll('.tool-card').forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(query) ? '' : 'none';
    });
  });

  // Add click event listeners to all tool cards
  const toolCards = document.querySelectorAll('.tool-card');
  toolCards.forEach((card, index) => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', function () {
      const cardTitle = this.querySelector('h3').textContent;
      alert(`You clicked on: ${cardTitle}\n\nThis tool helps with OSINT investigations!`);
    });
    
    // Add hover effect with DOM manipulation
    card.addEventListener('mouseover', function () {
      this.style.transform = 'scale(1.05)';
      this.style.transition = 'transform 0.3s ease';
    });
    
    card.addEventListener('mouseout', function () {
      this.style.transform = 'scale(1)';
    });
  });

  // Add confirmation pop-up when leaving page
  window.addEventListener('beforeunload', function (e) {
    if (searchBar.value.length > 0) {
      e.preventDefault();
      e.returnValue = '';
      return '';
    }
  });
});
