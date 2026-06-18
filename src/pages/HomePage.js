import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import FeatureCard from '../components/FeatureCard';
import SectionCard from '../components/SectionCard';
import TopicCard from '../components/TopicCard';
const sections = [
    {
        title: 'Mobilografiya',
        description: 'Telefon kamerasidan pro darajada foydalanish, yorug‘lik, kompozitsiya va videotasvir olish bo‘yicha to‘liq qo‘llanma.',
    },
    {
        title: 'SMM strategiya',
        description: 'Kontent rejalashtirish, platforma targeti, auditoriya tahlili va viral postlar yaratish bo‘yicha batafsil yo‘riqnoma.',
    },
    {
        title: 'Video montaj',
        description: 'Uy sharoitida video olish, videotasvirni keyingi darajaga ko‘tarish va montaj ilovalari bilan ishlash.',
    },
    {
        title: 'Ilovalar',
        description: 'Kamera, tahrir, rang sozlash, audio va grafika uchun eng yaxshi mobil ilovalar va ularni amalda ishlatish.',
    },
    {
        title: 'Mashqlar',
        description: 'Kunlik challenge, vazifalar va mashqlar bilan 2 oy davomida amaliy bilimni mustahkamlash.',
    },
    {
        title: 'Checklist',
        description: 'Ijodiy kontent yaratish, tarqatish va natijalarni o‘lchash uchun zarur bo‘lgan 100+ masala.',
    },
    {
        title: 'Case-study',
        description: 'Real loyihalar va muvaffaqiyat hikoyalari orqali mobilografiya va SMM kampaniyalarini o‘rganish.',
    },
];
const features = [
    {
        title: 'Proffessional kamera sozlamalari',
        details: [
            'ISO, shutter speed, aperture o‘zgarishlaridan to‘g‘ri foydalanish.',
            'Telefon kamerasida fokus, HDR va portrait rejimlaridan maksimal foydalanish.',
            'Yorug‘lik sharoitida mukammal tasvir olish uchun 12 qoidaning keltirilishi.',
        ],
        label: 'Mobilografiya',
    },
    {
        title: 'Bepul va premium ilovalar',
        details: [
            'Kamera, film effekt, rang balansi va slow-motion uchun eng yaxshi mobil app tavsiyalari.',
            'Android va iOS uchun qulay dastur parametrlari va tez start qo‘llanmalari.',
            'Montaj, ovoz, tekst va vizual effektlar uchun 10+ ideal ilova.',
        ],
        label: 'Ilovalar',
    },
    {
        title: 'SMM kontent strategiyasi',
        details: [
            'TikTok, Instagram Reels, Telegram va YouTube Shorts uchun kontent rejasi.',
            'Target auditoriyani aniqlash va brend ovozini yaratish.',
            'Post, story va carousellarni samarali kombinatsiya qilish.',
        ],
        label: 'Strategiya',
    },
    {
        title: 'Uy sharoitida video yaratish',
        details: [
            'Ovoz sifati, yoritish hamda fonni tez tayyorlash maslahatlari.',
            'Ekspozitsiya va kompozitsiya variantlarini oddiy usullarda bajarish.',
            'Shot list tuzish, storyboard va videoni 3 bosqichda suratga olish.',
        ],
        label: 'Amaliy Mashqlar',
    },
];
const topics = [
    {
        title: 'Yorug‘lik va sahna tuzilishi',
        description: 'Oddiy uy sharoitida mobil kamerada professional yorug‘lik yaratish, kuchli va yumshoq soya hosil qilish.',
        bullets: [
            'Tabiiy yorug‘likdan foydalanish: oynadan tushuvchi yorug‘likni boshqarish.',
            'Qattiq va yumshoq yoritish usullari, reflektor va aksessuarlar.',
            'Telefonni stabilizatsiya qilish va minimal jihozlar bilan yaxshilash.',
        ],
    },
    {
        title: 'Kompozitsiya va ramkaga joylash',
        description: 'Telefon bilan suratga olishda 5 ta asosiy kompozitsiya qoidalarini qo‘llash va dinamik kadrlar yaratish.',
        bullets: [
            'QRoidasi, nodir burchaklar, segmentatsiya va ramka o‘tkazish.',
            'Kamera burilishi, yuqoridan qarash va pastdan qarash texnikalari.',
            'Vizual hikoya yaratish uchun kadrlar ketma-ketligi.',
        ],
    },
    {
        title: 'SMM uchun vizual brend',
        description: 'Kontentga yagona rang palitrasi, shrifti va grafik uslubni berish orqali ekran ustida ajralib turish.',
        bullets: [
            'Post uchun maksimal 3 rang va 2 shrift qoidasini tanlash.',
            'Uzluksiz story, cover va highlight vizual konsept.',
            'Brend ovozi: qisqa caption, qo‘ng‘iroq chaqiruvlari va hashtag formulalari.',
        ],
    },
    {
        title: 'TikTok va Reels optimizatsiyasi',
        description: 'Algoritmga mos audio, davomiylik va timingni tanlash. Barcha platformalarda yuqori ko‘rinish uchun amaliy yondashuv.',
        bullets: [
            'Trend audio tanlash, hashtag va caption sirlari.',
            'Eng yaxshi 3-daqiqa ichida engagementini oshirish.',
            'Thumbnail va birinchi 3 soniyada tomoshabinni ushlab qolish.',
        ],
    },
];
const practiceSteps = [
    {
        title: '1-hafta: tayyorgarlik',
        summary: 'Telefon kamerasini o‘rganish, asosiy sozlamalar va sahna tayyorlash. 7 ta oddiy video mashq.',
        bullets: [
            'Kamera rejimlarini o‘rganish, manual va avtomatik qidirilganari.',
            'Lightroom Mobile bilan rang sozlash mashqi.',
            'Tez montaj uchun 3 ta ssenariy yozish.',
        ],
    },
    {
        title: '2-hafta: kontent strategiyasi',
        summary: 'Post rejalari, audience profiling va 7 kunlik kontent kalendari yaratish.',
        bullets: [
            'Foto, video va story kontentning qaysi turi qayerga tushishini aniqlash.',
            'Weekly challenge: 1 kunlik story, 1 post, 1 video.',
            'Hashataglar va caption yozish uchun shablonlar.',
        ],
    },
    {
        title: '3-hafta: montaj va effektlar',
        summary: 'Vlog, ta’lim, va reklama uchun video montaj. Ovoz, kesish va o‘tishlarni tez bajarish.',
        bullets: [
            'Kinematik videolar uchun 3 ta sodda o‘tish.',
            'Audio to‘g‘rilash va fon musiqa qo‘shish.',
            'Final video eksport qilish va platformaga yuklash maslahati.',
        ],
    },
    {
        title: '4-hafta: natijalarni o‘lchash',
        summary: 'Post statistikasi, engagement va conversionni tahlil qilish. 30 kunlik progress journal.',
        bullets: [
            'Eng yaxshi kontent modelini aniqlash.',
            'KPI: reach, saves, comments va shares.',
            'O‘z auditoriyangiz uchun feedback so‘rash usullari.',
        ],
    },
];
const faqItems = [
    {
        question: 'Sayt kimlar uchun yaxshi?',
        answer: 'Mobil fotografiya va SMMni o‘rganishni istagan boshlang‘ich va o‘rta darajadagi ijodkorlar uchun. Uyni montaj, kontent yaratish va targ‘ib qilishni o‘rganish uchun mos.',
    },
    {
        question: 'Qanday qurilmalar kerak?',
        answer: 'O‘rta darajadagi Android yoki iOS smartfon, video montaj uchun minimal jihozlar, internet va SMM hisoblar.',
    },
    {
        question: 'Kitob yoki video kurs bormi?',
        answer: 'Sayt kontenti text, visuals va amaliy check-listlar bilan to‘ldiriladi. Keyingi bosqichda video qo‘llanmalar ham qo‘shiladi.',
    },
];
export default function HomePage() {
    return (_jsxs("div", { children: [_jsx("section", { className: "hero", children: _jsxs("div", { className: "hero-content", children: [_jsx("p", { className: "eyebrow", children: "Pro Mobilografiya va SMM Akademiyasi" }), _jsx("h1", { children: "Mobilografiya va SMM bo\u2018yicha to\u2018liq o\u2018quv portal" }), _jsx("p", { children: "Telefon orqali kontent yaratish, video montaj qilish va auditoriyani jalb qilish uchun pro darajadagi maslahatlar, mashqlar, 2 oyli bilim yo\u2018nalishi va professional cheatsheetlar." })] }) }), _jsxs("section", { className: "overview", children: [_jsxs("div", { className: "section-header", children: [_jsx("p", { className: "eyebrow", children: "Sayt tarkibi" }), _jsx("h2", { children: "Bilim markazi" })] }), _jsx("div", { className: "grid", children: sections.map((item) => (_jsx(SectionCard, { title: item.title, description: item.description }, item.title))) })] }), _jsxs("section", { className: "features", children: [_jsxs("div", { className: "section-header", children: [_jsx("p", { className: "eyebrow", children: "Nimani o\u2018rganasiz" }), _jsx("h2", { children: "Eng muhim 4 yo\u2018nalish" })] }), _jsx("div", { className: "feature-grid", children: features.map((item) => (_jsx(FeatureCard, { title: item.title, details: item.details, label: item.label }, item.title))) })] }), _jsxs("section", { className: "topics", children: [_jsxs("div", { className: "section-header", children: [_jsx("p", { className: "eyebrow", children: "Chuqur kontent" }), _jsx("h2", { children: "Har bir bo\u2018lim uchun batafsil bilim" })] }), _jsx("div", { className: "topic-grid", children: topics.map((item) => (_jsx(TopicCard, { title: item.title, description: item.description, bullets: item.bullets }, item.title))) })] }), _jsxs("section", { className: "program", children: [_jsxs("div", { className: "section-header", children: [_jsx("p", { className: "eyebrow", children: "2 oyli o\u2018quv rejasi" }), _jsx("h2", { children: "Haftalik mashqlar va nazariy ta\u2019lim" })] }), _jsx("div", { className: "steps", children: practiceSteps.map((step) => (_jsxs("article", { className: "step-card", children: [_jsx("h3", { children: step.title }), _jsx("p", { children: step.summary }), _jsx("ul", { children: step.bullets.map((item) => (_jsx("li", { children: item }, item))) })] }, step.title))) })] }), _jsx("section", { className: "callout", children: _jsxs("div", { children: [_jsx("p", { className: "eyebrow", children: "Katta ma\u2019lumot bazasi" }), _jsx("h2", { children: "100+ amaliy masala va o\u2018quv nazariyasi" }), _jsx("p", { children: "Bu sayt mobilografiya, SMM, video montaj va ilovalarga oid barcha kerakli materiallarni bitta joyda taqdim etadi. Har bir bo\u2018lim uy sharoitida bajarilishi uchun moslashtirilgan." })] }) }), _jsxs("section", { className: "faq", children: [_jsxs("div", { className: "section-header", children: [_jsx("p", { className: "eyebrow", children: "Yordam va javoblar" }), _jsx("h2", { children: "Eng ko\u2018p so\u2018raladigan savollar" })] }), _jsx("div", { className: "faq-grid", children: faqItems.map((item) => (_jsxs("article", { className: "faq-card", children: [_jsx("h4", { children: item.question }), _jsx("p", { children: item.answer })] }, item.question))) })] })] }));
}
