import { Services } from "@/components/home/Services";
import { PageHeader } from "@/components/PageHeader";
import { PricingCard } from "@/components/home/PricingCard";

export default function PricingPage() {
    return (
        <>
            <PageHeader
                title="Simple Pricing"
                subtitle="Quality driving education shouldn't be complicated. We offer one flat, affordable rate."
            />
            <div className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <PricingCard />
                </div>
            </div>
            <Services />
        </>
    );
}
