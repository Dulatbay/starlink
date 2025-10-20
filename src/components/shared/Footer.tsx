import {Container} from "../../ui/Container.tsx";
import { useTranslation } from "react-i18next";

export const Footer = () => {
    const { t } = useTranslation();
    const year = new Date().getFullYear();
    return (
        <footer className="bg-[#F3F3F5]">
            <Container className="pt-6 md:pt-8 pb-8 md:pb-16 lg:pb-[120px]">
                <div className="flex flex-col gap-6 md:gap-8">
                    <hr className={`w-full border-[#D5DAE1]`}/>

                    <div className="flex justify-center">
                        <p className="text-sm md:text-base text-center">{t('footer.copyright', { year })}</p>
                    </div>
                </div>
            </Container>
        </footer>
    )
}