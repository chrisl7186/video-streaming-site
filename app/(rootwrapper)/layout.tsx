import React, {ReactElement} from "react";

export default function RootLayout({children}: Readonly<{ children: ReactElement; }>) {
    return (
        <div className="flex min-h-screen items-center justify-center">
            {children}
        </div>
    );
}