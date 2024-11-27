"use client";
import TableComponent from "@/utils/Table";
import React, { useEffect, useState } from "react";
import "../../user.css";
import fetchWrapper from "@/api/fetchWrapper";
import { formatDateToDDMMYYYY } from "@/utils/functions/dateFormat";
import { downloadApi, patientApiRoutes } from "@/api/apiRoutes";
import Image from "next/image";
import Modal from "@/ui/modals/Modal";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import { weekData } from "@/utils/constants";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { patientRoutes } from "@/utils/routes";
import { downloadBlob } from "@/utils/functions/downloadFile";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import HeaderWithBackButton from "@/components/HeaderWithBackButton";

export default function MyData() {
  //hooks
  const router = useRouter();

  //local states
  const [searchTerm, setSearchTerm] = useState("");
  const [myDataList, setMyDataList] = useState([]);
  const [popupVisible, setPopupVisible] = useState(null); // Popup visibility state
  const [reportId, setReportId] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState("Current Week");
  const [pageSize, setPageSize] = useState(10);
  const [pageIndex, setPageIndex] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [loading, setLoading] = useState(false);

  // columns for my data list table
  const columns = [
    { Header: "Reports", accessor: "fileName" },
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
            <div className="absolute right-0 mt-1 w-32 bg-white border shadow rounded">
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

  useEffect(() => {
    fetchMyData();
  }, [pageIndex]);

  // functions

  // handle myData list
  const fetchMyData = async () => {
    try {
      setLoading(true);
      const response = await fetchWrapper(
        `${patientApiRoutes.myData}?page=${pageIndex}&limit=${pageSize}`
      );
      const { data, message, meta } = await response;
      if (data.length > 0) {
        setMyDataList(data);
        setTotalRecords(meta?.total);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  // handle filtered data  serached by name
  const filteredData = (myDataList ?? []).filter((item) =>
    item?.fileName?.toLowerCase()?.includes(searchTerm.toLowerCase())
  );

  // functions for download report
  const handleDownloadReport = async (path) => {
    try {
      await fetch(`${downloadApi.downloadReport}/${path?.id}`, {
        method: "GET", // Default method
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "69420",
          Authorization: `Bearer ${getCookieInClient("auth.token")}`,
        },
      })
        .then(async (res) => {
          // Convert the response to a Blob
          const blob = await res.blob();
          downloadBlob(blob, path.fileName);
          toast.success("Report downloaded successfully!");
        })
        .catch((err) => {
          console.log(err);
        });
    } catch (error) {
      toast.error(error.message || "Failed to delete.");
    }
  };

  // handle function to delete report from list
  const handleDelete = async () => {
    try {
      const deleteReportApiRequest = await fetchWrapper(
        `${patientApiRoutes.report}/${reportId}`,
        {
          method: "DELETE",
        }
      );
      const myDataClone = [...myDataList];
      const findIndexToBeDeleted = myDataClone.findIndex(
        (report) => report.id === reportId
      );
      if (findIndexToBeDeleted > -1) {
        // only splice array when item is found
        myDataClone.splice(findIndexToBeDeleted, 1); // 2nd parameter means remove one item only
      }
      setMyDataList(myDataClone);
      toast.success(deleteReportApiRequest.message);
      setReportId(null);
    } catch (error) {
      toast.error(error.message || "Failed to delete.");
    }
  };

  const handlePageSizeChange = (newSize) => setPageSize(newSize);

  // Handler for page index change
  const handlePageChange = (newPageIndex) => {
    setPageIndex(newPageIndex + 1);
  };

  return (
    <div className="p-4">
      <HeaderWithBackButton heading={" My Data"} displayAddReport={true} />
      <div className="bg-white p-4 rounded">
        <div className="flex items-center mt-4 space-x-4">
          <div className="flex gap-3 items-center bg-white rounded  text-black">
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
            pageSize={pageSize}
            showPagination={true}
            onPageSizeChange={handlePageSizeChange}
            onPageChange={handlePageChange}
            totalRecords={totalRecords}
            loading={loading}
          />
        </div>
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
