import { useEffect } from 'react';

const TelegramLoginButton = () => {
  useEffect(() => {
    // Đăng ký hàm onTelegramAuth trên window để Telegram widget gọi được
    window.onTelegramAuth = (user) => {
      fetch('http://localhost:3001/auth/telegram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user)
      })
      .then(res => res.json())
      .then(data => {
        console.log('Login success', data);
        localStorage.setItem('token', data.token);
      });
    };

    const script = document.createElement('script');
    script.src = 'https://telegram.org/js/telegram-widget.js?7';
    script.setAttribute('data-telegram-login', 'ednomBot'); // không có @
    script.setAttribute('data-size', 'large');
    script.setAttribute('data-onauth', 'onTelegramAuth(user)');
    script.async = true;

    document.getElementById('telegram-login-button').appendChild(script);

    return () => {
      // Cleanup: xóa script khi component unmount
      document.getElementById('telegram-login-button').innerHTML = '';
      delete window.onTelegramAuth;
    };
  }, []);

  return <div id="telegram-login-button"></div>;
};

function App() {
  return (
    <div className="App">
      <h1>Login with Telegram</h1>
      <TelegramLoginButton />
    </div>
  );
}

export default App;
