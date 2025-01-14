import { useState } from "react";
import ReachOutForm from "./ReachOutForm";
import PartnerWithUsForm from "./PartnerWithUsForm";

export default function ReachOut() {
    const [activeTab, setActiveTab] = useState("Reach Out to Us");

    return (
        <div className="tabs flex bg-gradient-to-r from-teal-500 to-green-400">
            <div className="flex gap-4 w-full bg-white p-6 rounded-lg shadow-lg">
                <div>
                    <div className="flex gap-4 mb-6">
                        <button
                            className={`px-4 py-2 text-sm font-medium rounded-md ${activeTab === "Reach Out to Us"
                                ? "bg-teal-600 text-white"
                                : "bg-teal-200 text-teal-700"
                                }`}
                            onClick={() => setActiveTab("Reach Out to Us")}
                        >
                            Reach Out to Us
                        </button>
                        <button
                            className={`px-4 py-2 text-sm font-medium rounded-md ${activeTab === "Partner With Us"
                                ? "bg-teal-600 text-white"
                                : "bg-teal-200 text-teal-700"
                                }`}
                            onClick={() => setActiveTab("Partner With Us")}
                        >
                            Partner With Us
                        </button>
                    </div>

                    <h1 className="text-2xl font-bold text-teal-700 mb-4">
                        Order / Know more about FlahyRecovery
                    </h1>
                    <p className="text-gray-700 mb-6">
                        Connect with us to learn how FlahyRecovery can help you regain control of your health journey.
                    </p>
                </div>

                <div>
                    {activeTab === "Reach Out to Us" ?
                        <ReachOutForm />
                        :
                        <PartnerWithUsForm />}
                </div>
            </div>
        </div>
    );
}
