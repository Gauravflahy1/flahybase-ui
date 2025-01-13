"use client"
import { patientApiRoutes } from "@/api/apiRoutes";
import fetchWrapper from "@/api/fetchWrapper";
import CloseModalButton from "@/components/shared/CloseModal";
import { getCurrentWeekDates } from "@/utils/constants";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function UserDownloadReport({
    onClose,
}) {

    const t = useTranslations("");

    //local states
    const [searchTerm, setSearchTerm] = useState("");
    const [myDataList, setMyDataList] = useState([]);
    const [reportId, setReportId] = useState(null);
    const [selectedFilter, setSelectedFilter] = useState(
        JSON.stringify(getCurrentWeekDates())
    );
    const [pageSize, setPageSize] = useState(10);
    const [pageIndex, setPageIndex] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);
    const [loading, setLoading] = useState(false);
    const fetchMyData = useCallback(async () => {
        try {
            setLoading(true);
            const { start, end } = JSON.parse(selectedFilter || "");

            const response = await fetchWrapper(
                `${patientApiRoutes.myData}?page=${pageIndex}&limit=${pageSize}&search=${searchTerm}&from=${start}&to=${end}`
            );
            const { data, message, meta } = await response;

            setMyDataList(data || []);
            setTotalRecords(meta?.total);
        } catch (e) {
            toast.error(e.message || `${t("error.catchError")}`)
        } finally {
            setLoading(false);
        }
    }, [pageIndex, pageSize, searchTerm, selectedFilter, t]);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            fetchMyData();
        }, 500);

        return () => clearTimeout(timeoutId); // Clean up the timeout on unmount or when dependencies change
    }, [fetchMyData]);
    // handle filtered data  serached by name
    const filteredData = (myDataList ?? []).filter((item) =>
        item?.file_name?.toLowerCase()?.includes(searchTerm.toLowerCase())
    );


    return (
        <div className="text-black fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg w-full max-w-3xl p-6 shadow-lg max-h-[80vh] md:max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex justify-between items-cente  border-b border-[#F3F3F3] pb-4">
                    <h2 className="text-xl text-black font-medium">Download Flahyrecovery Report</h2>
                    <CloseModalButton onClose={onClose} />
                </div>
                <div className="flex flex-col w-full justify-between gap-2">
                    {filteredData.map((report) => {
                        return <div className="pt-4 pb-4 w-full flex justify-between gap-2">
                            <div>
                                {report.file_name}
                            </div>
                            <div
                                className="bg-[#2CAEA6] p-2 rounded-lg"
                                onClick={() => handleDownload(reportId)}

                            >
                                <Image
                                    width={20}
                                    height={20}
                                    src='/images/download-icon.svg'
                                    alt='Download Report'
                                />
                            </div>
                        </div>
                    })}
                </div>


            </div>
        </div>
    );
}
