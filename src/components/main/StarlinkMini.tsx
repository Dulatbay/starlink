import lightningIcon from "../../assets/advantage-icons/lightning-icon.svg";
import sunriseIcon from "../../assets/advantage-icons/sunrise-icon.svg";
import bullseyeArrowIcon from "../../assets/advantage-icons/bullseye-arrow-icon.svg";
import {Container} from "../../ui/Container.tsx";
import StarlinkKitCard from "../shared/StarlinkKitCard.tsx";
import Advantage from "../shared/Advantage.tsx";
import { useTranslation } from "react-i18next";

export default function StarlinkMini() {
    const { t } = useTranslation();
    const scrollToSubmit = () => {
        document.getElementById('starlink-submit')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const advantages = [
        {icon: lightningIcon, title: t('mini.advantages.a1')},
        {icon: sunriseIcon, title: t('mini.advantages.a2')},
        {icon: bullseyeArrowIcon, title: t('mini.advantages.a3')},
    ];

    return (
        <section className="bg-[#FFF] w-full">
            <Container className="py-16 md:py-20 lg:py-[120px]">
                <div className="w-full flex flex-col lg:flex-row lg:justify-between gap-8 lg:gap-0">
                    <StarlinkKitCard
                        title={t('mini.kitTitle')}
                        description={t('mini.desc')}
                        price="320 000 ₸"
                        onCtaClick={scrollToSubmit}
                    />

                    <div className="flex flex-col gap-8 md:gap-12 lg:gap-20 w-full lg:w-auto">
                        {advantages.map((item, idx) => (
                            <Advantage key={idx} icon={item.icon} title={item.title} />
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    )
}