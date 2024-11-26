"use client";
import React, { useEffect, useState } from "react";
import TableComponent from "@/utils/Table";
import fetchWrapper from "@/api/fetchWrapper";
import { formatDateToDDMMYYYY } from "@/utils/functions/dateFormat";
import Modal from "@/ui/modals/Modal";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import Image from "next/image";
import { patientApiRoutes } from "@/api/apiRoutes";
import { weekData } from "@/utils/constants";

export default function FlahyRecoveryReports() {
  const [searchTerm, setSearchTerm] = useState("");
  const [reportList, setreportList] = useState([]);
  const [totalRecords, setTotalRecords] = useState(10);
  const [popupVisible, setPopupVisible] = useState(null); // Popup visibility state
  const [reportId, setReportId] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState("Current Week");

  const columns = [
    {
      Header: "Reports",
      accessor: "fileName",

      Cell: ({ value }) => {
        return value ? value : "File not uploaded yet";
      },
    },
    {
      Header: "Date",
      accessor: "createdAt",
      Cell: ({ value }) => formatDateToDDMMYYYY(value) || "--",
    },
    {
      Header: "Action",
      accessor: "action",
      Cell: ({ row }) => (
        <div className="relative">
          <button
            onClick={() =>
              setPopupVisible((prev) => (prev === row.index ? null : row.index))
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
          {popupVisible === row.index && (
            <div className="  mt-1 w-32 bg-white border shadow rounded">
              {row.original.fileName && (
                <button
                  onClick={() => handleDownloadReport(row.original)}
                  className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                >
                  Download
                </button>
              )}
              <button
                onClick={() => setReportId(row.original.id)}
                className="block w-full px-4 py-2 text-left text-red-600 hover:bg-gray-100"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      ),
    },
  ];

  const handleDelete = async () => {
    try {
      await fetchWrapper(`${patientApiRoutes.reoprt}/${reportId}`, {
        method: "DELETE",
      });
      toast.success("Report deleted successfully!");
      setReportId(null);
    } catch (error) {
      toast.error(error.message || "Failed to delete.");
    }
  };

  const handleDownloadReport = async (path) => {
    const pathArray = path.filePath.split("/");
    try {
      const response = await fetchWrapper(
        `${patientApiRoutes.downloadReports}/${pathArray[pathArray.length - 1]}`
      );
      // Convert the response to a Blob
      const blob = await response.blob();
      downloadBlob(blob, path.fileName);
      toast.success("Report downloaded successfully!");
    } catch (error) {
      toast.error(error.message || "Failed to delete.");
    }
  };

  const filteredData = (reportList ?? []).filter((item) =>
    item?.fileName?.toLowerCase()?.includes(searchTerm.toLowerCase())
  );

  const handlePageSizeChange = (newSize) => setPageSize(newSize);

  // Handler for page index change
  const handlePageChange = (newPageIndex) => setPageIndex(newPageIndex + 1);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await fetchWrapper(`${patientApiRoutes.reportList}`);
      const { data, message, meta } = await response;
      if (data.length > 0) {
        setreportList(data);
      }
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-lg font-semibold">FlahyRecovery Reports</h1>
      <div className="flex items-center mt-4 space-x-4">
        <div className="flex gap-3 items-center bg-white rounded mb-4 text-black">
          <select
            value={selectedFilter}
            onChange={(e) => setSelectedFilter(e.target.value)}
            className="border rounded px-3 py-2"
          >
            {weekData.map((item) => {
              return (
                <option key={item} value={item}>
                  {item}
                </option>
              );
            })}
          </select>
        </div>
        <input
          type="text"
          placeholder="Search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border p-2 rounded w-1/3"
        />
      </div>
      <div className="mt-4">
        <TableComponent
          columns={columns}
          data={filteredData}
          searchTerm={searchTerm}
          pageSize={10}
          showPagination={true}
          onPageSizeChange={handlePageSizeChange}
          onPageChange={handlePageChange}
          totalRecords={totalRecords}
        />
      </div>
      <Modal show={!!reportId} onClose={() => setReportId(null)}>
        <ConfirmDeleteModal
          onClose={() => setReportId(null)}
          onConfirm={handleDelete}
          message="report"
        />
      </Modal>
    </div>
  );
}
