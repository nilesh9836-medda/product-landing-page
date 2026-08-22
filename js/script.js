document.querySelectorAll('.faq-question').forEach(button => {
      button.addEventListener('click', () => {
        const answer = button.nextElementSibling;
        const isOpen = answer.style.maxHeight && answer.style.maxHeight !== '0px';

        // Close all open answers
        document.querySelectorAll('.faq-answer').forEach(el => el.style.maxHeight = null);
        document.querySelectorAll('.faq-question span').forEach(el => el.textContent = '+');

        // Toggle clicked item
        if (!isOpen) {
          answer.style.maxHeight = answer.scrollHeight + 'px';
          button.querySelector('span').textContent = '-';
        }
      });
    });