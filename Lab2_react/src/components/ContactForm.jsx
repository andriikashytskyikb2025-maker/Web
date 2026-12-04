import { useState, useEffect } from 'react';

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 60000); // 1 хвилина (60000 мс)

    return () => clearTimeout(timer);
  }, []);

  // Умовний рендеринг: якщо isOpen === false, нічого не рендериться
  if (!isOpen) return null;

  return (
    <div className="modal" onClick={() => setIsOpen(false)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <span className="close-btn" onClick={() => setIsOpen(false)}>
          &times;
        </span>
        <h3>Contact Me</h3>
        {/* Встав свій реальний код замість ВАШ_ЕНДПОЙНТ */}
        <form action="https://formspree.io/f/xbgyrywq" method="POST">
          <label>
            Name:
            <input type="text" name="name" required />
          </label>
          <label>
            Email:
            <input type="email" name="email" required />
          </label>
          <label>
            Phone number:
            <input type="tel" name="phone" required />
          </label>
          <label>
            Message:
            <textarea name="message" rows="4" required></textarea>
          </label>
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;