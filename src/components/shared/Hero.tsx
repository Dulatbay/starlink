import {Container} from "../../ui/Container.tsx";
import {CustomButton} from "../../ui/CustomButton.tsx";
import {useTranslation} from "react-i18next";
import bgImg from "../../assets/BG.png";
import acceptedIcon from "../../assets/hero/accepted.svg";
import wifiIcon from "../../assets/hero/wifi.svg";
import internetIcon from "../../assets/hero/internet.svg";
import phoneIcon from "../../assets/hero/phone-icon.svg";
import whatsappIcon from "../../assets/hero/whatsapp-icon.svg";

export default function Hero() {
    const {t, i18n} = useTranslation();
    const isKk = (i18n.language || '').startsWith('kk');

    const heroMinHeights = isKk
        ? "min-h-[460px] sm:min-h-[520px] md:min-h-[620px] lg:min-h-[700px] xl:min-h-[800px]"
        : "min-h-[400px] sm:min-h-[500px] md:min-h-[600px] lg:min-h-[700px] xl:min-h-[800px]";

    const heroFontSize = isKk
        ? "text-xs sm:text-base md:text-lg lg:text-xl"
        : "text-sm sm:text-base md:text-lg lg:text-xl";

    const scrollToSubmit = () => {
        document.getElementById('starlink-submit')?.scrollIntoView({behavior: 'smooth', block: 'start'});
    };

    return (
        <>
            <div className={'flex flex-col'}>
                <div
                    className={`relative ${heroMinHeights} bg-cover bg-center bg-no-repeat text-white`}
                    style={{backgroundImage: `url(${bgImg})`}}
                >
                    <div className="absolute inset-0 bg-black/20"/>

                    <Container
                        className="flex flex-col justify-between gap-5 relative z-10 h-full py-6 sm:py-8 md:py-12 lg:py-16">
                        <div
                            className="max-w-full lg:max-w-xl flex flex-col gap-2 sm:gap-4 md:gap-6 lg:gap-8 2xl:gap-10">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[56px] font-bold leading-tight font-inter">
                                {t('header.title')}
                            </h2>
                            <p className="text-base sm:text-lg md:text-xl font-normal max-w-full lg:max-w-[360px] opacity-80">
                                {t('header.subtitle')}
                            </p>
                            <CustomButton className="w-full sm:w-auto sm:max-w-[200px] md:max-w-[250px] rounded-lg"
                                          onClick={scrollToSubmit}>
                                {t('cta.submit')}
                            </CustomButton>
                        </div>

                        <div
                            className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between rounded-lg bg-[#13131312]/35 backdrop-blur-md px-3 sm:px-4 md:px-5 lg:px-8 py-3 sm:py-4 gap-4 lg:gap-0">
                            <ul className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3 sm:gap-4 md:gap-6 lg:gap-10 text-white/90 text-xs sm:text-sm md:text-base w-full lg:w-auto">
                                <li className={`flex items-center gap-2 sm:gap-3 md:gap-4 lg:gap-6 ${heroFontSize} font-[400]`}>
                                    <img src={acceptedIcon} alt="" width={24} height={24}
                                         className="sm:w-[28px] sm:h-[28px] md:w-[32px] md:h-[32px] lg:w-10 lg:h-10"/>
                                    <span>{t('header.feature1')}</span>
                                </li>
                                <li className={`flex items-center gap-2 sm:gap-3 md:gap-4 lg:gap-6 ${heroFontSize} font-[400]`}>
                                    <img src={wifiIcon} alt="" width={24} height={24}
                                         className="sm:w-[28px] sm:h-[28px] md:w-[32px] md:h-[32px] lg:w-10 lg:h-10"/>
                                    <span>{t('header.feature2')}</span>
                                </li>
                                <li className={`flex items-center gap-2 sm:gap-3 md:gap-4 lg:gap-6 ${heroFontSize} font-[400]`}>
                                    <img src={internetIcon} alt="" width={24} height={24}
                                         className="sm:w-[28px] sm:h-[28px] md:w-[32px] md:h-[32px] lg:w-10 lg:h-10"/>
                                    <span>{t('header.feature3')}</span>
                                </li>
                            </ul>

                            <div
                                className="flex absolute flex-col items-center gap-2 sm:gap-3 md:gap-4 shrink-0 right-2 md:top-1 lg:top-5 xl:-top-5 xl:right-0">
                                <a
                                    href="tel:+77000000000"
                                    aria-label="Позвонить"
                                    className="inline-flex h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-[#113CB9]"
                                >
                                    <img src={phoneIcon} alt="" width={16} height={16}
                                         className="sm:w-5 sm:h-5 md:w-6 md:h-6"/>
                                </a>

                                <a
                                    href="https://wa.me/77000000000"
                                    aria-label="Написать в WhatsApp"
                                    className="inline-flex h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-[#22C55E]"
                                >
                                    <img src={whatsappIcon} alt="" width={16} height={16}
                                         className="sm:w-5 sm:h-5 md:w-6 md:h-6"/>
                                </a>
                            </div>
                        </div>
                    </Container>
                </div>
            </div>
        </>
    );
}
