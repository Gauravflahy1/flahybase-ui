"use client";
import { useCallback, useEffect, useState } from "react";
import TableComponent from "@/utils/Table";
import fetchWrapper from "@/api/fetchWrapper";
import { formatDateToDDMMYYYY } from "@/utils/functions/dateFormat";
import { labPatients } from "@/actions/userLogin/checkLoginType";
import Image from "next/image";
import { useTranslations } from "next-intl";
import debounce from "@/utils/debounce";

export default function PatientsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState();
  const [pageSize, setPageSize] = useState(10);
  const [pageIndex, setPageIndex] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const t = useTranslations("LAB.LAB_PATIENT")
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

  useEffect(() => {
    fetchPatients();
  }, [pageIndex, pageSize, debouncedSearchTerm]);

  const patientsColumns = [
    {
      Header: `${t("phoneNumber")}`, accessor: "contact",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${t("name")}`, accessor: "first_name",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${t("flahyID")}`, accessor: "flahybase_id",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${t("date")}`, accessor: "created_at",
      Cell: ({ value }) => formatDateToDDMMYYYY(value) || "--",
    },
    // {
    //   Header: "Action",
    //   accessor: "action",
    //   Cell: () => (
    //     <a
    //       href='#'
    //       className='text-green-600'>
    //       + Create Order
    //     </a>
    //   ),
    // },
  ];

  const fetchPatients = async () => {
    setLoading(false)
    try {
      // const response = await labPatients()
      const response = await fetchWrapper(
        `/api/lab/all-patient?page=${pageIndex}&limit=${pageSize}&search=${searchTerm}`
      );
      if (response?.errors) {
        toast.error(response?.errors?.[0]?.message || error.message || "An error occurred!");
        return;
      }
      setData(response?.data)
      setTotalRecords(response?.meta?.total ?? 0)
    } catch (error) {
      toast.errror(error.message || "An error occurred!")
    } finally {
      setLoading(false)
    }
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    updateSearchTerm(e.target.value);
    setPageIndex(1);
}

  // Filtered data based on search term
  // const filteredData = data && (data ?? []).filter((item) =>
  //   item?.first_name?.toLowerCase()?.includes(searchTerm.toLowerCase())
  // );

  const handlePageSizeChange = (newSize) => setPageSize(newSize);

  // Handler for page index change
  const handlePageChange = (newPageIndex) => setPageIndex(newPageIndex + 1);


  const updateSearchTerm = useCallback(
    debounce((term) => {
        setDebouncedSearchTerm(term);
    }, 500),
    []
);

  return (
    <div className='min-h-[calc(100vh-77px)] bg-lightGray p-4'>
      {/* Header Section */}
      <div className='bg-white flex justify-between items-center mb-4 p-2 sm:p-8 rounded-lg'>
        <h1 className='text-xl font-bold text-black'>{t("patients")}</h1>
      </div>

      {/* Table Section */}
      <div className='p-4 bg-white rounded-lg min-h-[calc(100vh-237px)]'>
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
              value={searchTerm}
              onChange={handleSearchChange}
              className='w-full text-base pr-3 py-1 border-none focus:outline-none bg-[#F7F9FB] text-black'
            />
          </div>

        </div>

        <TableComponent
          columns={patientsColumns}
          data={data ?? []}
          searchTerm={searchTerm}
          showPagination={true}
          loading={loading}
          pageSize={pageSize}
          totalRecords={totalRecords}
          onPageSizeChange={handlePageSizeChange}
          onPageChange={handlePageChange}
          pageSizeIndex={pageIndex}
        />
      </div>
    </div >
  );
}
