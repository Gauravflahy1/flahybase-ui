"use client";
import { useCallback, useEffect, useState } from "react";
import TableComponent from "@/utils/Table";
import fetchWrapper from "@/api/fetchWrapper";
import storageUtils from "@/utils/functions/storageUtils";
import { formatDateToDDMMYYYY } from "@/utils/functions/dateFormat";
import { labSpecimenReports } from "@/actions/userLogin/checkLoginType";
import Image from "next/image";
import downloadWrapper from "@/api/downloadReport";
import { downloadBlob } from "@/utils/functions/downloadFile";
import { toast } from "react-toastify";
import { adminApiRoutes } from "@/api/apiRoutes";
import { useTranslations } from "next-intl";
import debounce from "@/utils/debounce";

export default function PatientsPage() {
    const [data, setData] = useState([]);
    const [searchSpecimens, setSearchSpecimens] = useState("");
    const [loading, setLoading] = useState(false);
    const [pageSize, setPageSize] = useState(10);
    const [pageIndex, setPageIndex] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);
    const t = useTranslations("LAB.LAB_SPECIMEN_REPORT");
    const dashboardT = useTranslations("LAB.LAB_DASHBOARD");
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

    useEffect(() => {
        fetchSpecimenReports();
    }, [pageIndex, pageSize, debouncedSearchTerm]);

    const fetchSpecimenReports = async () => {
        setLoading(true);
        try {
            // const response = await labSpecimenReports();
            const response = await fetchWrapper(
                `/api/report/report-list?page=${pageIndex}&limit=${pageSize}&search=${searchSpecimens}`
            );
            setTotalRecords(response?.meta?.total ?? 0)
            setData(response?.data);
        } catch (error) {
            console.error("Error during POST request:", error); // Handle any errors
        } finally {
            setLoading(false)
        }
    };

    const updateSearchTerm = useCallback(
        debounce((term) => {
            setDebouncedSearchTerm(term);
        }, 500),
        []
    );

    const handlePageSizeChange = (newSize) => setPageSize(newSize);

    // Handler for page index change
    const handlePageChange = (newPageIndex) => setPageIndex(newPageIndex + 1);

    const handleDownloadReport = async (path) => {
        try {
            const response = await downloadWrapper(
                `${adminApiRoutes.downloadReport}/${path?.id}`
            );
            // Convert the response to a Blob
            const blob = await response.blob();
            downloadBlob(blob, path.first_name);
            // toast.success(t('success.reportDownload'));
        } catch (error) {
            toast.error(error.message || t("error.failedDelete"));
        }
    };

    const specimenColumns = [
        {
            Header: t("fileName"), accessor: "file_name",
            Cell: ({ value }) => value || "--",
        },
        {
            Header: t("name"), accessor: "first_name",
            Cell: ({ value }) => value || "--",

        },
        {
            Header: t("specimenID"), accessor: "specimen_id",
            Cell: ({ value }) => value || "--",
        },
        {
            Header: t("date"), accessor: "created_at",
            Cell: ({ value }) => formatDateToDDMMYYYY(value) || "--",
        },
        {
            Header: t("action"),
            accessor: "action",
            Cell: ({ row }) => (
                row.original.file_name && row.original.file_name && <button onClick={() => handleDownloadReport(row.original)} className="text-green-600">
                    {dashboardT("downloadReport")}
                </button>
            ),
        },
    ];

    const handleSearchChange = (e) => {
        setSearchSpecimens(e.target.value);
        updateSearchTerm(e.target.value);
        setPageIndex(1);
    }

    // Filtered data based on search term
    // const filteredData = data && (data ?? []).filter((item) =>
    //     item?.first_name?.toLowerCase()?.includes(searchTerm.toLowerCase())
    // );
    return (
        <div className='min-h-[calc(100vh-77px)] bg-lightGray p-4'>
            {/* <div className='mx-auto'> */}
            {/* Header Section */}
            <div className='bg-white flex justify-between items-center mb-4 p-2 sm:p-8 rounded-lg'>
                <h1 className='text-xl font-bold text-black'>{t("specimenReports")}</h1>
            </div>

            {/* Table Section */}
            <div className='p-4 bg-white rounded-lg min-h-[calc(100vh-232px)]'>
                <div className='flex justify-end items-center mb-4'>

                    <div className="flex items-center gap-2 bg-[#F7F9FB] py-1 px-3 max-w-[280px] w-full">
                        <Image
                            src="/images/search.svg"
                            alt="search-icon"
                            width={16}
                            height={16}
                        />
                        <input
                            type='text'
                            placeholder='Search phone no./flahy id'
                            value={searchSpecimens}
                            onChange={handleSearchChange}
                            className='w-full text-base pr-3 py-1 border-none focus:outline-none bg-[#F7F9FB] text-black'
                        />
                    </div>

                </div>
                <TableComponent
                    columns={specimenColumns}
                    data={data ?? []}
                    searchTerm={searchSpecimens}
                    showPagination={true}
                    loading={loading}
                    pageSize={pageSize}
                    totalRecords={totalRecords}
                    onPageSizeChange={handlePageSizeChange}
                    onPageChange={handlePageChange}
                    pageSizeIndex={pageIndex}
                />
            </div>
            {/* </div> */}
        </div >
    );
}
