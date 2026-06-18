import { jsx as _jsx } from "react/jsx-runtime";
import SectionPage from './SectionPage';
import { mobilographySection } from '../data/content';
export default function MobilographyPage() {
    return _jsx(SectionPage, { section: mobilographySection });
}
