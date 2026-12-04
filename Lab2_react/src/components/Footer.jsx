import { useState, useEffect } from 'react';

function Footer() {
  const [sysInfo, setSysInfo] = useState({ userAgent: '', platform: '' });

  useEffect(() => {
    const info = {
      userAgent: navigator.userAgent,
      platform: navigator.platform,
    };

    // Зберігаємо дані в localStorage при монтуванні
    localStorage.setItem('reactSystemInfo', JSON.stringify(info));

    // Отримуємо дані з localStorage для відображення
    const savedData = JSON.parse(localStorage.getItem('reactSystemInfo'));
    if (savedData) {
      setSysInfo(savedData);
    }
  }, []);

  return (
    <footer className="cv-footer">
      <strong>System Info (localStorage):</strong>
      <ul>
        <li><b>Platform:</b> {sysInfo.platform}</li>
        <li><b>User Agent:</b> {sysInfo.userAgent}</li>
      </ul>
    </footer>
  );
}

export default Footer;