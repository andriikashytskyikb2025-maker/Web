document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Зберігання даних про ОС та браузер у localStorage
  const systemData = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    cookiesEnabled: navigator.cookieEnabled,
    screen: `${window.screen.width}x${window.screen.height}`
  };

  localStorage.setItem('browserAndOS', JSON.stringify(systemData));

  // Відображення всього вмісту localStorage у футері
  const footer = document.getElementById('footer-info');
  let footerContent = '<strong>System Info (localStorage):</strong><ul>';
  
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    const val = localStorage.getItem(key);
    footerContent += `<li><b>${key}:</b> ${val}</li>`;
  }
  footerContent += '</ul>';
  footer.innerHTML = footerContent;


  // 2. Завантаження коментарів із JSONPlaceholder
  const variantNumber = 16; // <-- ЗАМІНИ НА СВІЙ ПОРЯДКОВИЙ НОМЕР У ЖУРНАЛІ ГРУПИ
  const commentsContainer = document.getElementById('comments-container');

  fetch(`https://jsonplaceholder.typicode.com/posts/${variantNumber}/comments`)
    .then(response => {
      if (!response.ok) throw new Error('Network error');
      return response.json();
    })
    .then(comments => {
      commentsContainer.innerHTML = '';
      comments.forEach(comment => {
        const div = document.createElement('div');
        div.className = 'comment-card';
        div.innerHTML = `
          <h4>${comment.name} (${comment.email})</h4>
          <p>${comment.body}</p>
        `;
        commentsContainer.appendChild(div);
      });
    })
    .catch(err => {
      commentsContainer.innerHTML = `<p>Failed to load reviews: ${err.message}</p>`;
    });


  // 3. Модальне вікно через 1 хвилину (60000 мс)
  const modal = document.getElementById('feedback-modal');
  const closeBtn = document.getElementById('close-modal');

  setTimeout(() => {
    modal.classList.remove('hidden');
  }, 60000);

  closeBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
  });

  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.add('hidden');
    }
  });


  // 4. Автоматична та ручна зміна теми (07:00 - 21:00 денна, інший час - нічна)
  const themeBtn = document.getElementById('theme-toggle');
  const hour = new Date().getHours();

  if (hour >= 7 && hour < 21) {
    document.body.classList.remove('dark-theme');
  } else {
    document.body.classList.add('dark-theme');
  }

  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
  });

});