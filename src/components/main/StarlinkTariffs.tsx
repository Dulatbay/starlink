import treeIcon from "../../assets/pricing-card-icons/tree-icon.svg";
import tractorIcon from "../../assets/pricing-card-icons/tractor-icon.svg";
import briefcaseIcon from "../../assets/pricing-card-icons/briefcase-icon.svg";
import PricingCard from "../shared/PricingCard.tsx";
import { Container } from "../../ui/Container.tsx";
import { useTranslation } from "react-i18next";

export default function StarlinkTariffs() {
    const { t } = useTranslation();
    const scrollToSubmit = () => {
        document.getElementById('starlink-submit')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <section className="bg-[#F3F3F5] w-full">
            <Container className="pt-16 md:pt-20 lg:pt-[120px] pb-10 md:pb-16 lg:pb-20">
                <div className="w-full flex flex-col gap-12 md:gap-16 lg:gap-20">
                    <div className="w-full flex flex-col items-center gap-4 md:gap-6">
                        <h2 className="font-inter text-[#131313] text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight md:leading-10 lg:leading-11 tracking-[-0.48px] text-center">
                            {t('tariffs.title')}
                        </h2>
                        <p className="max-w-[350px] text-center text-[#667085] text-lg md:text-xl leading-6">
                            {t('tariffs.subtitle')}
                        </p>
                    </div>

                    <div className="flex flex-col lg:flex-row justify-center items-center lg:items-stretch gap-6 md:gap-8 lg:gap-6 xl:gap-8">
                        <PricingCard
                            variant="light"
                            icon={treeIcon}
                            title={t('tariffs.forVillages')}
                            description={t('tariffs.forVillagesDesc')}
                            price={39000}
                            per={t('tariffs.per')}
                            onCtaClick={scrollToSubmit}
                            className="w-full lg:w-auto lg:flex-1 lg:max-w-[400px] xl:max-w-[415px]"
                        />

                        <PricingCard
                            variant="primary"
                            icon={tractorIcon}
                            title={t('tariffs.forFarmers')}
                            description={t('tariffs.forFarmersDesc')}
                            price={45000}
                            per={t('tariffs.per')}
                            onCtaClick={scrollToSubmit}
                            className="w-full lg:w-auto lg:flex-1 lg:max-w-[400px] xl:max-w-[415px]"
                        />

                        <PricingCard
                            variant="dark"
                            icon={briefcaseIcon}
                            title={t('tariffs.forBusiness')}
                            description={t('tariffs.forBusinessDesc')}
                            price={t('tariffs.businessPriceFrom')}
                            badge={t('tariffs.best')}
                            per={t('tariffs.per')}
                            onCtaClick={scrollToSubmit}
                            className="w-full lg:w-auto lg:flex-1 lg:max-w-[400px] xl:max-w-[415px]"
                        />
                    </div>
                </div>
            </Container>
        </section>
    );
}