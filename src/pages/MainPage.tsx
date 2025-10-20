import {MainLayout} from "../layouts/MainLayout.tsx";
import StarlinkStandard from "../components/main/StarlinkStandard.tsx";
import StarlinkSpeed from "../components/main/StarlinkSpeed.tsx";
import StarlinkMini from "../components/main/StarlinkMini.tsx";
import StarlinkTariffs from "../components/main/StarlinkTariffs.tsx";
import {SpecialOfferBanner} from "../components/main/SpecialOfferBanner.tsx";
import StarlinkSubmit from "../components/main/StarlinkSubmit.tsx";

export default function MainPage() {
    return (
        <MainLayout>
            <StarlinkStandard/>
            <StarlinkSpeed/>
            <StarlinkMini/>
            <StarlinkTariffs/>
            <SpecialOfferBanner/>
            <StarlinkSubmit/>
        </MainLayout>
    )
}