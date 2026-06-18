import { Link } from 'react-router-dom';

type PageLayoutProps = {
  children: React.ReactNode;
};

export default function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="page-layout">
      <nav className="navbar">
        <div className="brand">Mobilografiya SMM</div>
        <div className="nav-links">
          <Link to="/">Bosh sahifa</Link>
          <Link to="/mobilografiya">Mobilografiya</Link>
          <Link to="/smm">SMM</Link>
          <Link to="/montaj">Montaj</Link>
          <Link to="/ilovalar">Ilovalar</Link>
          <Link to="/mashqlar">Mashqlar</Link>
        </div>
      </nav>
      <main className="page-content">{children}</main>
    </div>
  );
}
