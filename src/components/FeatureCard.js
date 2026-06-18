import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function FeatureCard({ title, details, label }) {
    return (_jsxs("article", { className: "feature-card", children: [_jsxs("div", { className: "feature-card-header", children: [_jsx("h3", { children: title }), label ? _jsx("span", { className: "feature-label", children: label }) : null] }), _jsx("ul", { children: details.map((detail) => (_jsx("li", { children: detail }, detail))) })] }));
}
