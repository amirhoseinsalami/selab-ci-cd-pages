import { NavLink } from 'react-router-dom';

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <span className="brand">آزمایش ششم مهندسی نرم‌افزار</span>
        <nav aria-label="ناوبری اصلی">
          <NavLink to="/" end>خانه</NavLink>
          <NavLink to="/pipeline">پایپ‌لاین</NavLink>
          <NavLink to="/deployment">استقرار</NavLink>
        </nav>
      </div>
    </header>
  );
}
