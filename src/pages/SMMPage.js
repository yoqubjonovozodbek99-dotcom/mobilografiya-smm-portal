import { jsx as _jsx } from "react/jsx-runtime";
import SectionPage from './SectionPage';
import { smmSection } from '../data/content';
export default function SMMPage() {
    return _jsx(SectionPage, { section: smmSection });
}
