"use client";

import { useEffect, useState } from "react";
import TableComponent from "@/utils/Table";
import fetchWrapper from "@/api/fetchWrapper";
import { useTranslations } from "next-intl";
import { weekData } from "@/utils/constants";
import Modal from "@/ui/modals/Modal";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import { toast } from "react-toastify";
import Image from "next/image";

export default function AllPatientsReport() {
  const t = useTranslations('AdminReports')
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("Current Week");
  const [isClient, setIsClient] = useState(false);
  const [data, setData] = useState([]);
  const [popupVisible, setPopupVisible] = useState(null);
  const [pageSize, setPageSize] = useState(5);
  const [pageIndex, setPageIndex] = useState(1);
  const [isModalOpen, setModalOpen] = useState(null);
  const [totalRecords, setTotalRecords] = useState(0);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    fetchReports()
  }, [pageIndex, pageSize]);

  const handlePageSizeChange = (newSize) => setPageSize(newSize);


  // Handler for page index change
  const handlePageChange = (newPageIndex) => setPageIndex(newPageIndex + 1);

  const handleDelete = async () => {
    try {
      await fetchWrapper(`/api/report/${isModalOpen}`, {
        method: "DELETE",
      });
      toast.success("Report deleted successfully!");
      setModalOpen(null);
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

      // Create a URL for the Blob
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = path.fileName;
      document.body.appendChild(link);
      link.click();

      // Clean up
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success("Report downloaded successfully!");
    } catch (error) {
      toast.error(error.message || "Failed to delete.");
    }
  }

  const fetchReports = async () => {
    try {
      const response = await fetchWrapper(
        `/api/report/report-list?page=${pageIndex}&limit=${pageSize}`
      );
      const data = await response.json();
      setData(data?.data)
      setTotalRecords(data?.meta?.total)
    } catch (error) {
      console.error("Error during GET request:", error); // Handle any errors
    }
  };

  const columns = [
    {
      Header: "Reports",
      accessor: "fileName",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: "Date",
      accessor: "date",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: "Specimen ID",
      accessor: "specimenId",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: "Customer/Flahy ID",
      accessor: "customerId",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: "Action",
      accessor: "action",
      Cell: ({ row }) => (
        <div className="relative">
          <button
            onClick={() => setPopupVisible((prev) => (prev === row.index ? null : row.index))}
            className="text-gray-500"
          >
            <Image
              src="/images/three-dots-icon.svg"
              alt="Logo"
              width={2}
              height={2}
            />
          </button>
          {popupVisible === row.index && (
            <div className="absolute right-0 mt-2 w-32 bg-white border shadow rounded">
              {row.original.fileName && <button onClick={() => handleDownloadReport(row.original)} className="block w-full px-4 py-2 text-left hover:bg-gray-100">
                Download
              </button>}
              <button className="block w-full px-4 py-2 text-left hover:bg-gray-100">
                Share
              </button>
              <button onClick={() => setModalOpen(row.original.id)} className="block w-full px-4 py-2 text-left text-red-600 hover:bg-gray-100">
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
    item.specimenId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className='h-screen bg-gray-100 p-6'>
      <div className='bg-white flex justify-between items-center mb-6 shadow-md p-10 rounded-[10px]'>
        <h1 className='text-xl font-bold text-black'>{t('heading')}</h1>
      </div>
      <div className="bg-white rounded-[12px] p-4">
        {isClient && (
          <div className='flex gap-4 items-center bg-white mb-4 text-black'>
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className='border rounded px-3 py-2'>
              {weekData.map((item) => {
                return <option key={item} value={item}>{item}</option>
              })}
            </select>
            <input
              type='text'
              placeholder={t('searchReportText')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className='border rounded px-3 py-2'
            />
          </div>
        )}

        <div className='bg-white rounded shadow-md'>
          <TableComponent
            columns={columns}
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
        show={!!isModalOpen}
        onClose={() => setModalOpen(null)}
      >
        <ConfirmDeleteModal
          onClose={() => setModalOpen(null)}
          onConfirm={handleDelete}
        />
      </Modal>
    </div>
  );
}
