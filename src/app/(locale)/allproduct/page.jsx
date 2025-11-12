'use client';
import Image from "next/image";
import { Layout } from "antd";
import NavigationBar from "@/components/mainNavigationBar";
import AppFooter from "@/components/Footer";
import { useRouter } from "next/navigation";
const { Header, Content, Footer } = Layout;

const AllProduct = () => {
    const router = useRouter();

    const products = [
        {
            title: "FlahyLife",
            points: [
                "Get personalized insights on nutrients, vitamins, and exercise choices tailored to your unique biology for optimal health.",
                "Smart Susceptibility Analysis - Flahy’s AI assess your body’s unique susceptibilities to prevalent conditions for ranking health priorities and delivering connected health suggestions for 360° wellness.",
                "Know about 45+ drugs and optimal dosages most likely to work for you, spanning pain, inflammation, cardiac, respiratory, digestive health, and stress/anxiety.",
            ],
            image: "/life/flahy-banner1.png",
            button: "Click to Order",
            link: "/flahylife",
            price: "₹9500"
        },
        {
            title: "FlahyClarity",
            points: [
                "Personalized Medication Recommendations & Your Personal AI.",
                "Save Significant Time & Money by Skipping Hit-&-Trial.",
                "Avoid Side Effects with Optimal Medication & Dosage.",
            ],
            image: "/clarity/clarity-banner-1.webp",
            button: "Click to Order",
            link: "/flahyclarity",
            price: "₹13560",
        },
        {
            title: "FlahyNeuro",
            points: [
                "FlahyNeuro’s pharmacogenetic assessment enables quick identification of the optimal treatment in conditions across Migraine, Epilepsy, Acute Pain, Neurodegeneration, Neurodevelopment, and more.",
                "Additional emerging biomarker assessments further help with care personalization, nutrition, and lifestyle changes."

            ],
            image: "/neuro/neuro-banner1.png",
            button: "Click to Order",
            link: "/flahyneuro",
            price: "₹13560",
        },
        {
            title: "FlahyRecovery",
            points: [
                "Predict treatment sensitivity, especially to immunotherapy, with Flahy’s proprietary immunity biomarker.",
                "Receive Personalized Treatment Recommendations & Prognosis.",
                "Determine Tumour Mutational Burden, Microsatellite Instability, & Homologous Repair Deficiency.",
            ],
            image: "/images/recovery_banner.png",
            button: "Click to Order",
            link: "/oncology",
            price: "₹52965",
        },
    ];

    return (
        <div>
            <Header className="flex w-full p-0 bg-white">
                <NavigationBar />
            </Header>
            <div className="px-8 py-8 font-sans bg-gray-50 min-h-screen bg-[url('/clarity/bg-report.webp')] bg-cover bg-center">

                <h1 className="text-center text-2xl sm:text-5xl mb-8 font-semibold">Please Order From the Below to Begin Your Health Journey</h1>
                <div className="flex flex-col gap-10 max-w-5xl mx-auto">
                    {products.map((product, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-8 flex flex-col md:flex-row justify-between gap-8"
                        >
                            {/* Left side — text */}
                            <div className="flex-1">
                                <h2 className="text-2xl font-bold text-center sm:text-left mb-6 text-gray-800">{product.title}</h2>
                                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                                    {product.points.map((point, i) => (
                                        <li key={i}>{point}</li>
                                    ))}
                                </ul>
                                <p className="mt-6 text-xl text-center sm:text-left">
                                    <strong>Price:</strong> <span className="text-gray-900">{product.price}</span><span> (excl. of taxes)</span>
                                </p>
                            </div>

                            {/* Right side — image + button */}
                            <div className="flex-1 flex flex-col items-center">
                                <Image
                                    src={product.image}
                                    alt={product.title}
                                    width={300}
                                    height={250}
                                    className="rounded-xl object-contain"
                                />
                                <div className="w-full flex justify-center mt-4">
                                    <button
                                        onClick={() => router.push(product.link)}
                                        className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
                                    >
                                        {product.button}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer className="p-0 bg-white">
                <AppFooter />
            </Footer>
        </div>
    );
};

export default AllProduct;
