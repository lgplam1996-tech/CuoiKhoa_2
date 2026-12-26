import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="header">
      <Link to="/" className="logo">ViVu</Link>
      <nav><Link to="/">Tour</Link><Link to="/admin">Quản trị</Link></nav>
    </header>
  );
}
