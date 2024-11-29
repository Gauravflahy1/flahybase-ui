"use client";
import { useEffect, useState } from "react";
import TableComponent from "@/utils/Table";
import fetchWrapper from "@/api/fetchWrapper";
import storageUtils from "@/utils/functions/storageUtils";
import { formatDateToDDMMYYYY } from "@/utils/functions/dateFormat";
import { labSpecimenReports } from "@/actions/userLogin/checkLoginType";
import Image from "next/image";

export default function PatientsPage() {
    const [data, setData] = useState([]);
    const [searchSpecimens, setSearchSpecimens] = useState("");
    const [loading, setLoading] = useState(false);
    const [pageSize, setPageSize] = useState(10);
    const [pageIndex, setPageIndex] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);

    useEffect(() => {
        fetchSpecimenReports();
    }, [pageIndex, pageSize]);

    const fetchSpecimenReports = async () => {
        setLoading(true);
        try {
            // const response = await labSpecimenReports();
            const response = await fetchWrapper(
                `/api/report/report-list?page=${pageIndex}&limit=${pageSize}&search=${searchTerm}`
            );
            console.log({ reports: response })
            setTotalRecords(response?.meta?.total ?? 0)
            setData(response?.data);
        } catch (error) {
            console.error("Error during POST request:", error); // Handle any errors
        } finally {
            setLoading(false)
        }
    };

    const handlePageSizeChange = (newSize) => setPageSize(newSize);

    // Handler for page index change
    const handlePageChange = (newPageIndex) => setPageIndex(newPageIndex + 1);


    const specimenColumns = [
        {
            Header: "Phone Number", accessor: "created.contact",
            Cell: ({ value }) => value || "--",
        },
        {
            Header: "Name", accessor: "created.first_name",
            Cell: ({ value }) => value || "--",

        },
        {
            Header: "Customer/Flahy ID", accessor: "created.flahybase_id",
            Cell: ({ value }) => value || "--",
        },
        {
            Header: "Date", accessor: "createdcreated_at",
            Cell: ({ value }) => formatDateToDDMMYYYY(value) || "--",
        },
        {
            Header: "Action",
            accessor: "action",
            Cell: () => (
                <a
                    href='#'
                    className='text-green-600'>
                    + Create Order
                </a>
            ),
        },
    ];

    // Filtered data based on search term
    // const filteredData = data && (data ?? []).filter((item) =>
    //     item?.first_name?.toLowerCase()?.includes(searchTerm.toLowerCase())
    // );
    return (
        <div className='min-h-[calc(100vh-77px)] bg-lightGray p-4'>
            {/* <div className='mx-auto'> */}
            {/* Header Section */}
            <div className='bg-white flex justify-between items-center mb-4 p-2 sm:p-8 rounded-lg'>
                <h1 className='text-xl font-bold text-black'>Specimen Reports</h1>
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
                            onChange={(e) => setSearchSpecimens(e.target.value)}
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

                />
            </div>
            {/* </div> */}
        </div >
    );
}
