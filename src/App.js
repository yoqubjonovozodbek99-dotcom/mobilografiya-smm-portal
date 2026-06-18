import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
function App() {
    const [darkMode, setDarkMode] = useState(true);
    return (_jsxs("div", { className: darkMode ? 'app dark' : 'app light', children: [_jsx("header", { className: "hero header-nav", children: _jsxs("div", { className: "nav-inner", children: [_jsx("div", { className: "brand", children: "Mobilografiya SMM" }), _jsxs("nav", { className: "nav-links", children: [_jsx(Link, { to: "/", children: "Bosh sahifa" }), _jsx(Link, { to: "/mobilografiya", children: "Mobilografiya" }), _jsx(Link, { to: "/smm", children: "SMM" }), _jsx(Link, { to: "/montaj", children: "Montaj" }), _jsx(Link, { to: "/ilovalar", children: "Ilovalar" }), _jsx(Link, { to: "/mashqlar", children: "Mashqlar" })] }), _jsx("button", { className: "toggle-theme", onClick: () => setDarkMode(!darkMode), children: darkMode ? 'Yorug‘ rejim' : 'Qorong‘ rejim' })] }) }), _jsx(Outlet, {}), _jsx("footer", { className: "footer", children: _jsx("p", { children: "Uzbek mobilografiya va SMM portali \u2014 yangiliklar, trening va amaliy mashqlar." }) })] }));
}
export default App;
