import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
import ru from './locales/ru.json';
import kk from './locales/kk.json';

const resources = {
    ru: {translation: ru},
    kk: {translation: kk},
};

function detectInitialLang(): 'ru' | 'kk' {
    if (typeof window !== 'undefined') {
        const path = window.location.pathname || '/';
        if (path === '/kk' || path.startsWith('/kk/')) return 'kk';
        return 'ru';
    }
    return 'ru';
}

const initialLng = detectInitialLang();

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: initialLng,
        fallbackLng: 'ru',
        interpolation: {
            escapeValue: false,
        },
    });

export default i18n;
