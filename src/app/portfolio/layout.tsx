import { redirect } from "next/navigation";
import { Navbar } from "../ui/Navbar";


export default function Layout({children}: {children: React.ReactNode}) {
    return (
        <div className="flex flex-col-reverse sm:flex-col min-h-screen">
            <Navbar /> {/* Client Component */}
            <main className="flex-1">{children}</main>
        </div>
    );
}