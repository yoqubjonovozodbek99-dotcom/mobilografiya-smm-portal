import { jsx as _jsx } from "react/jsx-runtime";
import SectionPage from './SectionPage';
import { appsSection } from '../data/content';
export default function AppsPage() {
    return _jsx(SectionPage, { section: appsSection });
}
