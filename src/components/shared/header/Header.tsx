import { useState } from "react";
import { Container } from "../../../ui/Container.tsx";
import LanguageSwitch, {type Lang } from "./LanguageSwitch.tsx";
import { useTranslation } from "react-i18next";
import logoSvg from "../../../assets/logo.svg";
import { useLocation, useNavigate } from "react-router-dom";
import { useCountdown } from "../../../utils/countdown.ts";
import { PROMO_ENDS_AT } from "../../../config/promo.ts";

export default function Header() {
    const { t, i18n } = useTranslation();
    const [lang, setLang] = useState<Lang>((i18n.language === 'kk' || i18n.language === 'ru') ? (i18n.language as Lang) : 'ru');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const { formatted } = useCountdown(PROMO_ENDS_AT);

    const toggleMenu = () => setIsMenuOpen((v) => !v);

    const handleLangChange = (next: Lang) => {
        setLang(next);
        i18n.changeLanguage(next);
        try { localStorage.setItem('lang', next); } catch { void 0; }
        const path = next === 'kk' ? '/kk' : '/';
        const hash = location.hash || '';
        navigate(path + hash);
    };

    return (
        <div className={'sticky top-0 z-50 bg-white shadow-sm'}>
            <div className={'min-h-8 sm:min-h-9 md:min-h-10 bg-black flex flex-col justify-center overflow-hidden'}>
                <Container>
                    <div className="block lg:hidden overflow-hidden">
                        <div className="flex whitespace-nowrap animate-scroll">
                            <span className="text-white text-xs sm:text-sm font-medium flex-shrink-0">
                              <span className="link">{t('header.specialOffer')}</span>
                              <span className="mx-2">•</span>
                              <span>{t('header.tickerText')}</span>
                              <span className="mx-2">•</span>
                              <span className="font-bold">{formatted}</span>
                              <span className="mx-8"></span>
                            </span>

                            <span className="text-white text-xs sm:text-sm font-medium flex-shrink-0">
                              <span className="link">{t('header.specialOffer')}</span>
                              <span className="mx-2">•</span>
                              <span>{t('header.tickerText')}</span>
                              <span className="mx-2">•</span>
                              <span className="font-bold">{formatted}</span>
                              <span className="mx-8"></span>
                            </span>
                        </div>
                    </div>

                    <div className={'hidden lg:flex items-center justify-center text-white gap-3 text-[16px] font-medium'}>
                        <a href="" className={'link'}>{t('header.specialOffer')}</a>
                        <span className="text-center">{t('header.tickerText')}:</span>
                        <span className={'text-lg font-bold'}>{formatted}</span>
                    </div>
                </Container>
            </div>

            <div className={'min-h-[60px] sm:min-h-[66px] md:min-h-[72px] w-full flex items-center'}>
                <Container>
                    <div className="hidden lg:flex items-center relative w-full">
                        <div className="flex gap-2 sm:gap-2.5 md:gap-3 leading-4 md:leading-5">
                            <img src={logoSvg} alt=".." width={50} height={50}
                                 className="sm:w-[60px] sm:h-[60px] md:w-[80px] md:h-[80px] lg:w-[100px] lg:h-[100px]"/>
                            <div className="flex flex-col justify-center font-medium text-xs lg:text-sm">
                                <div>{t('header.topInfoLine1')}</div>
                                <div>{t('header.topInfoLine2')}</div>
                            </div>
                        </div>

                        <h1 className="hidden lg:block absolute left-1/2 -translate-x-1/2 font-medium text-lg lg:text-xl uppercase">
                            {t('header.centerTitle')}
                        </h1>

                        <div className="ml-auto">
                            <LanguageSwitch value={lang} onChange={handleLangChange}/>
                        </div>
                    </div>

                    <div className="flex lg:hidden items-center justify-between w-full">
                        <div className="flex gap-2 leading-4">
                            <img src={logoSvg} alt=".." width={40} height={40} className="w-10 h-10"/>
                            <div className="flex flex-col justify-center font-medium text-xs uppercase">
                                <div>STARLINK</div>
                                <div>Kazakhstan</div>
                            </div>
                        </div>

                        <button
                            onClick={toggleMenu}
                            className="flex flex-col justify-center items-center w-8 h-8 space-y-1.5 z-50"
                            aria-label="Toggle menu"
                        >
                            <span className={`block w-6 h-0.5 bg-black transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}/>
                            <span className={`block w-6 h-0.5 bg-black transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}/>
                            <span className={`block w-6 h-0.5 bg-black transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}/>
                        </button>
                    </div>

                    {isMenuOpen && (
                        <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t z-40">
                            <Container>
                                <div className="flex flex-col space-y-4 py-4">
                                    <div className="text-center">
                                        <div className="font-medium text-base">{t('header.topInfoLine1')}</div>
                                        <div className="text-gray-600 text-sm">{t('header.topInfoLine2')}</div>
                                    </div>

                                    <div className="flex justify-center">
                                        <LanguageSwitch value={lang} onChange={handleLangChange}/>
                                    </div>
                                </div>
                            </Container>
                        </div>
                    )}
                </Container>
            </div>
        </div>
    );
}
