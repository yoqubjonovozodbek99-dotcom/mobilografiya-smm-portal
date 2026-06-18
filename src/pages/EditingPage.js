import { jsx as _jsx } from "react/jsx-runtime";
import SectionPage from './SectionPage';
import { editingSection } from '../data/content';
export default function EditingPage() {
    return _jsx(SectionPage, { section: editingSection });
}
