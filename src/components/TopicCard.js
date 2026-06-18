import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function TopicCard({ title, description, bullets }) {
    return (_jsxs("article", { className: "topic-card", children: [_jsx("h4", { children: title }), _jsx("p", { children: description }), _jsx("ul", { children: bullets.map((bullet) => (_jsx("li", { children: bullet }, bullet))) })] }));
}
