import React, {PropsWithChildren} from 'react';

type MainProps = {

} & PropsWithChildren

export default function Main({children}: MainProps) {
    return (
        <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16">
            {children}
        </main>
    );
}
