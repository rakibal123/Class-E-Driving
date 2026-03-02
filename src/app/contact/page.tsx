import { Contact } from "@/components/home/Contact";
import { PageHeader } from "@/components/PageHeader";

export default function ContactPage() {
    return (
        <>
            <PageHeader
                title="Get in Touch"
                subtitle="Have questions? We are here to help. Reach out to schedule your first lesson."
            />
            <Contact />
        </>
    );
}
