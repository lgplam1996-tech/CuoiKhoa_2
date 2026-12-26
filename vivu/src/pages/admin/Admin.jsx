import { useState } from 'react';
import TourManager from './TourManager';
import BookingManager from './BookingManager';

export default function Admin() {
  const [isLoggedIn, setLoggedIn] = useState(false);

  function handleLogin(event) {
    event.preventDefault();
    const { user, password } = event.target.elements;
    if (user.value === 'admin' && password.value === '123456') setLoggedIn(true);
    else window.alert('Sai tài khoản hoặc mật khẩu.');
  }

  if (isLoggedIn) return <main className="container"><TourManager /><BookingManager /></main>;
  return (
    <form className="container form" onSubmit={handleLogin}>
      <input name="user" placeholder="Tài khoản" />
      <input name="password" type="password" placeholder="Mật khẩu" />
      <button>Đăng nhập</button>
    </form>
  );
}
