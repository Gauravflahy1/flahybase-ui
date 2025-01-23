"use client"
import { downloadApi, patientApiRoutes } from "@/api/apiRoutes";
import downloadWrapper from "@/api/downloadReport";
import fetchWrapper from "@/api/fetchWrapper";
import CloseModalButton from "@/components/shared/CloseModal";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import { getCurrentWeekDates } from "@/utils/constants";
import { downloadBlob } from "@/utils/functions/downloadFile";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function UserDownloadReport({
    onClose,
}) {
    const responseTranslation = useTranslations("responses");
    const t = useTranslations("");
    const downloadT = useTranslations("patientModule");

    //local states
    const [searchTerm, setSearchTerm] = useState("");
    const [myDataList, setMyDataList] = useState([]);
    const [selectedFilter, setSelectedFilter] = useState(
        JSON.stringify(getCurrentWeekDates())
    );
    const [isDownloading, setIsDownloading] = useState(false);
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
            toast.error(e.message || `${responseTranslation("error.catchError")}`)
        } finally {
            setLoading(false);
        }
    }, [pageIndex, pageSize, searchTerm, selectedFilter, responseTranslation]);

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
    const handleDownload = async (path) => {
        if (isDownloading) return
        try {
            setIsDownloading(true)
            const response = await downloadWrapper(
                `${downloadApi.downloadReport}/${path.id}`
            );
            // Convert the response to a Blob
            const blob = await response.blob();
            downloadBlob(blob, path.file_name);
            toast.success(`${responseTranslation("success.reportDownload")}`);
        } catch (error) {
            toast.error(
                error.message || `${responseTranslation("error.failedDownloadReport")}`
            );
        }
        finally {
            setIsDownloading(false)
        }
    };


    return (
        <div className="text-black fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4">
            {isDownloading && (
                <div
                    className={`bg-[#F9FAFC] text-black p-4 fixed top-14 right-5 m-4 z-50 rounded-lg shadow-lg flex items-center gap-2 transition-all duration-300 ease-in-out`}
                >
                    <div>
                        {t("LAB.LAB_DASHBOARD.downloadingReport")}
                    </div>
                </div>
            )}
            <div className="bg-white rounded-lg w-full max-w-3xl p-6 shadow-lg max-h-[80vh] md:max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex justify-between items-center border-b border-[#F3F3F3] pb-4">
                    <h2 className="text-xl text-black font-medium">{downloadT("downloadFlahyReport")}</h2>
                    <CloseModalButton onClose={onClose} />
                </div>
                {loading ? <CircularProgressLoader className="pt-4" color="green" /> :
                    <>
                        {filteredData.length > 0 ? <div className="flex flex-col w-full justify-between gap-2">

                            {filteredData.map((report, index) => {
                                return <div key={`report-${report.id}`} className="pt-4 pb-4 w-full flex justify-between gap-2 items-center">
                                    <div className="whitespace-nowrap overflow-hidden text-ellipsis">
                                        {report.file_name}
                                    </div>
                                    <button
                                        disabled={isDownloading}
                                        className={`bg-[#2CAEA6] p-2 rounded-lg ${isDownloading ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                                        onClick={() => handleDownload(report)}
                                    >
                                        <Image
                                            width={20}
                                            height={20}
                                            src='/images/user-download-icon.svg'
                                            alt='Download Report'
                                        />
                                    </button>
                                </div>
                            })}
                        </div> : <div className="pt-4 flex w-full justify-center items-center">
                            {t("TableComponent.noDataFound")}
                        </div>}
                    </>
                }
            </div>
        </div>
    );
}
