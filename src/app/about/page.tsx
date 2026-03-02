import { About } from "@/components/home/About";
import { PageHeader } from "@/components/PageHeader";

export default function AboutPage() {
    return (
        <>
            <PageHeader
                title="About Us"
                subtitle="Dedicated to building safe, confident, and skilled drivers in Palm Bay, Florida."
            />
            <About />
        </>
    );
}
