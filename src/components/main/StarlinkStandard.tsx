import settingsIcon from "../../assets/advantage-icons/settings-icon.svg";
import shieldZapIcon from "../../assets/advantage-icons/shield-zap-icon.svg";
import lightningIcon from "../../assets/advantage-icons/lightning-icon.svg";
import sunIcon from "../../assets/advantage-icons/sun-icon.svg";
import sunriseIcon from "../../assets/advantage-icons/sunrise-icon.svg";
import starlinkIcon from "../../assets/advantage-icons/starlink-icon.svg";
import {Container} from "../../ui/Container.tsx";
import StarlinkKitCard from "../shared/StarlinkKitCard.tsx";
import Advantage from "../shared/Advantage.tsx";
import { useTranslation } from "react-i18next";

export default function StarlinkStandard() {
    const { t } = useTranslation();
    const scrollToSubmit = () => {
        document.getElementById('starlink-submit')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const advantages = [
        {icon: settingsIcon, title: t('standard.advantages.a1')},
        {icon: shieldZapIcon, title: t('standard.advantages.a2')},
        {icon: lightningIcon, title: t('standard.advantages.a3')},
        {icon: sunIcon, title: t('standard.advantages.a4')},
        {icon: sunriseIcon, title: t('standard.advantages.a5')},
        {icon: starlinkIcon, title: t('standard.advantages.a6')},
    ];

    return (
        <section className="bg-[#F3F3F5] w-full">
            <Container className="pt-8 sm:pt-10 md:pt-16 lg:pt-20 pb-12 sm:pb-16 md:pb-20 lg:pb-[120px]">
                <div className="flex flex-col items-start gap-8 sm:gap-10 md:gap-20 lg:gap-40">
                    <div className="w-full flex flex-col lg:flex-row lg:justify-between gap-6 sm:gap-8 lg:gap-0">
                        <StarlinkKitCard
                            title={t('standard.kitTitle')}
                            price="320 000 ₸"
                            onCtaClick={scrollToSubmit}
                        />

                        <div className="w-full lg:max-w-[420px] min-h-[144px] text-[#667085] text-base sm:text-lg md:text-xl space-y-3 sm:space-y-4 md:space-y-6">
                            <p>{t('standard.text1')}</p>
                            <p>{t('standard.text2')}</p>
                        </div>
                    </div>

                    <div className="flex w-full flex-col items-start gap-8 sm:gap-10 md:gap-12 lg:gap-[72px]">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 w-full">
                            {advantages.slice(0, 3).map((a, i) => (
                                <Advantage key={i} icon={a.icon} title={a.title}/>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 w-full">
                            {advantages.slice(3, 6).map((a, i) => (
                                <Advantage key={i} icon={a.icon} title={a.title}/>
                            ))}
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    )
}