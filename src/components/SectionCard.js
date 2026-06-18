import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function SectionCard({ title, description }) {
    return (_jsxs("article", { className: "card", children: [_jsx("h3", { children: title }), _jsx("p", { children: description })] }));
}
