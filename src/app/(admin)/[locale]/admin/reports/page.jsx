"use client";

import { useCallback, useEffect, useState } from "react";
import TableComponent from "@/utils/Table";
import fetchWrapper from "@/api/fetchWrapper";
import { useTranslations } from "next-intl";
import { deleteMessage, weekData } from "@/utils/constants";
import Modal from "@/ui/modals/Modal";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import { toast } from "react-toastify";
import Image from "next/image";
import { downloadBlob } from "@/utils/functions/downloadFile";
import { formatDateToDDMMYYYY } from "@/utils/functions/dateFormat";

export default function AllPatientsReport() {
  const t = useTranslations('AdminReports')
  const reportColumnst = useTranslations('AdminDashboard.latestReportsColumns')
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("Current Week");
  const [isClient, setIsClient] = useState(false);
  const [data, setData] = useState([]);
  const [displayActionButton, setDisplayActionButton] = useState(null);
  const [pageSize, setPageSize] = useState(10);
  const [pageIndex, setPageIndex] = useState(1);
  const [reportId, setReportId] = useState(null);
  const [totalRecords, setTotalRecords] = useState(0);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const fetchReports = useCallback(async () => {
    try {
      const response = await fetchWrapper(
        `/api/report/report-list?page=${pageIndex}&limit=${pageSize}`
      );
      const data = await response;
      setData(data?.data)
      setTotalRecords(data?.meta?.total)
    } catch (error) {
      console.error("Error during GET request:", error); // Handle any errors
    }
  }, [pageIndex, pageSize])

  useEffect(() => {
    fetchReports()
  }, [fetchReports]);

  const handlePageSizeChange = (newSize) => setPageSize(newSize);


  // Handler for page index change
  const handlePageChange = (newPageIndex) => setPageIndex(newPageIndex + 1);

  const handleDelete = async () => {
    try {
      await fetchWrapper(`/api/report/${reportId}`, {
        method: "DELETE",
      });
      toast.success("Report deleted successfully!");
      setReportId(null);
      fetchReports()
    } catch (error) {
      toast.error(error.message || "Failed to delete.");
    }
  };

  const handleDownloadReport = async (path) => {
    const pathArray = path.filePath.split('/')
    try {
      const response = await fetchWrapper(`/api/report/downloads/reports/${pathArray[pathArray.length - 1]}`);
      // Convert the response to a Blob
      const blob = await response.blob();
      downloadBlob(blob, path.fileName)
      toast.success("Report downloaded successfully!");
    } catch (error) {
      toast.error(error.message || "Failed to delete.");
    }
  }

  const reportColumns = [
    {
      Header: `${reportColumnst('reports')}`, accessor: "fileName",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${reportColumnst('date')}`, accessor: "createdAt",
      Cell: ({ value }) => value ? formatDateToDDMMYYYY(value) : "--",
    },
    {
      Header: `${reportColumnst('specimenID')}`, accessor: "specimenId",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${reportColumnst('customerFlahyID')}`, accessor: "user",
      Cell: ({ value }) => value?.flahybase_id || "--",
    },
    {
      Header: `${reportColumnst('action')}`,
      accessor: "action",
      Cell: ({ row }) => (
        <div className="relative">
          <button
            onClick={() =>
              setDisplayActionButton((prev) => (prev === row.index ? null : row.index))
            }
            className="text-gray-500"
          >
            <Image
              src="/images/three-dots-icon.svg"
              alt="dots-icon"
              width={2}
              height={2}
            />
          </button>
          {displayActionButton === row.index && (
            <div className="absolute right-0 mt-1 w-32 bg-white border shadow rounded">
              {row.original.fileName && <button onClick={() => handleDownloadReport(row.original)} className="block w-full px-4 py-2 text-left hover:bg-gray-100">
                Download
              </button>}
              <button className="block w-full px-4 py-2 text-left hover:bg-gray-100">
                Share
              </button>
              <button onClick={() => setReportId(row.original.id)} className="block w-full px-4 py-2 text-left text-red-600 hover:bg-gray-100">
                Delete
              </button>
            </div>
          )}
        </div>
      ),
    },
  ];

  const columns = [
    {
      Header: `${reportColumnst('reports')}`,
      accessor: "fileName",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${reportColumnst('date')}`,
      accessor: "date",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${reportColumnst('specimenID')}`,
      accessor: "specimenId",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${reportColumnst('customerFlahyID')}`,
      accessor: "customerId",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${reportColumnst('action')}`,
      accessor: "action",
      Cell: ({ row }) => (
        <div className="relative">
          <button
            onClick={() => setDisplayActionButton((prev) => (prev === row.index ? null : row.index))}
            className="text-gray-500"
          >
            <Image
              src="/images/three-dots-icon.svg"
              alt="dots-icon"
              width={2}
              height={2}
            />
          </button>
          {displayActionButton === row.index && (
            <div className="absolute right-0 mt-2 w-32 bg-white border shadow rounded">
              {row.original.fileName && <button onClick={() => handleDownloadReport(row.original)} className="block w-full px-4 py-2 text-left hover:bg-gray-100">
                Download
              </button>}
              {row.original.fileName && <button onClick={() => handleShareReport(row.original)} className="block w-full px-4 py-2 text-left hover:bg-gray-100">
                Share
              </button>}
              <button onClick={() => setReportId(row.original.id)} className="block w-full px-4 py-2 text-left text-red-600 hover:bg-gray-100">
                Delete
              </button>
            </div>
          )}
        </div>
      ),
    },
  ];

  // Filtered data based on search term
  const filteredData = (data ?? []).filter((item) =>
    item?.specimenId?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleShareReport = async (path) => {
    const pathArray = path.filePath.split('/');
    try {
        const response = await fetchWrapper(`/api/report/downloads/reports/${pathArray[pathArray.length - 1]}`);
        const blob = await response.blob();

        const blobUrl = URL.createObjectURL(blob);
        window.open(blobUrl, '_blank');

        toast.success("Report opened successfully!");
    } catch (error) {
        toast.error(error.message || "Failed to open report.");
    }
};


  return (
    <div className='h-screen bg-gray-100 p-3 sm:p-6'>
      <div className='bg-white flex justify-between items-center mb-6 shadow-md p-10 rounded-[10px]'>
        <h1 className='text-xl font-bold text-black'>{t('heading')}</h1>
      </div>
      <div className="bg-white rounded-[12px] p-4">
        {isClient && (
          <div className='flex gap-4 items-center bg-white mb-4 text-black'>
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className='text-ms px-3 py-2 bg-[#F7F9FB] py-1 rounded h-10 focus:outline-none'>
              {weekData.map((item) => {
                return <option key={item} value={item}>{item}</option>
              })}
            </select>

            <div className="flex items-center gap-2 bg-[#F7F9FB] py-1 px-3 pe-5 max-w-[280px] w-full">
            <Image
              src="/images/search.svg"
              alt="search-icon"
              width={16}
              height={16}
            />
            <input
               type='text'
               placeholder={t('searchReportText')}
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-base	pr-3 py-1 border-none focus:outline-none bg-[#F7F9FB] text-[#6C7074]"
            />
          </div>
          </div>
        )}

        <div className='bg-white rounded shadow-md'>
          <TableComponent
            columns={reportColumns}
            data={filteredData}
            searchTerm={searchTerm}
            pageSize={pageSize}
            onPageSizeChange={handlePageSizeChange}
            onPageChange={handlePageChange}
            showPagination={true}
            totalRecords={totalRecords}
          />
        </div>
      </div>
      <Modal
        show={!!reportId}
        onClose={() => setReportId(null)}
      >
        <ConfirmDeleteModal
          onClose={() => setReportId(null)}
          onConfirm={handleDelete}
          message='report'
        />
      </Modal>
    </div>
  );
}
