import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
export default function PageLayout({ children }) {
    return (_jsxs("div", { className: "page-layout", children: [_jsxs("nav", { className: "navbar", children: [_jsx("div", { className: "brand", children: "Mobilografiya SMM" }), _jsxs("div", { className: "nav-links", children: [_jsx(Link, { to: "/", children: "Bosh sahifa" }), _jsx(Link, { to: "/mobilografiya", children: "Mobilografiya" }), _jsx(Link, { to: "/smm", children: "SMM" }), _jsx(Link, { to: "/montaj", children: "Montaj" }), _jsx(Link, { to: "/ilovalar", children: "Ilovalar" }), _jsx(Link, { to: "/mashqlar", children: "Mashqlar" })] })] }), _jsx("main", { className: "page-content", children: children })] }));
}
