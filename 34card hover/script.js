 // Add click event to cards
    document.querySelectorAll('.card').forEach(card => {
      card.addEventListener('click', function(e) {
        e.stopPropagation();
        
        // Add a pulse animation on click
        this.style.animation = 'pulse 0.4s ease';
        setTimeout(() => {
          this.style.animation = '';
        }, 400);

        // Log which card was clicked
        const cardNumber = this.querySelector('.card-number').textContent;
        const cardTitle = this.querySelector('.card-title').textContent;
        console.log(`Card clicked: ${cardNumber} - ${cardTitle}`);
      });
    });

    // Add pulse animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes pulse {
        0%, 100% { 
          transform: scale(1); 
          filter: brightness(1);
        }
        50% { 
          transform: scale(0.98); 
          filter: brightness(1.1);
        }
      }
    `;
    document.head.appendChild(style);

    // Optional: Add keyboard navigation
    document.addEventListener('keydown', (e) => {
      const cards = document.querySelectorAll('.card');
      if (e.key === '1') cards[0].click();
      if (e.key === '2') cards[1].click();
      if (e.key === '3') cards[2].click();
    });