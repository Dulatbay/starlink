import type {ReactNode} from "react";
import {Footer} from "../components/shared/Footer.tsx";
import Hero from "../components/shared/Hero.tsx";
import Header from "../components/shared/header/Header.tsx";

interface RootLayoutProps {
    children: ReactNode;
}

export const MainLayout = ({children}: RootLayoutProps) => {
    return (
        <div className="min-h-screen flex flex-col">
            <Header/>
            <Hero/>
            {children}
            <Footer/>
        </div>
    );
}