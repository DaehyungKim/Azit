import React from 'react';
import { Header } from './Header';



export const MainLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div>
            <Header />
            <main className="">
                {children}
            </main>
        </div>
    );
};

