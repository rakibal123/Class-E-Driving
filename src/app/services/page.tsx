import { Services } from "@/components/home/Services";
import { PageHeader } from "@/components/PageHeader";

export default function ServicesPage() {
    return (
        <>
            <PageHeader
                title="Our Services"
                subtitle="Professional Class E driving instruction tailored to your specific needs."
            />
            <Services />
        </>
    );
}
