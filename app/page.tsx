import type { Metadata } from "next";
import Home from "@/components/homepage/home-page";

// Title/description come from the root layout defaults (overridable from the admin
// Settings meta fields); the homepage only declares its canonical URL.
export const metadata: Metadata = {
    alternates: { canonical: "https://www.rowellblanca.dev" },
};

// Projects and articles come from NeonDB; refresh them every minute.
export const revalidate = 60;

export default function HomePage() {
    return <Home />;
}
