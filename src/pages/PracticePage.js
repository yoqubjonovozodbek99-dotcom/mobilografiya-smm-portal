import { jsx as _jsx } from "react/jsx-runtime";
import SectionPage from './SectionPage';
import { practiceSection } from '../data/content';
export default function PracticePage() {
    return _jsx(SectionPage, { section: practiceSection });
}
