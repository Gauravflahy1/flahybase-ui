"use client";
import React, { useEffect, useState } from "react";
import TableComponent from "@/utils/Table";
import fetchWrapper from "@/api/fetchWrapper";
import { formatDateToDDMMYYYY } from "@/utils/functions/dateFormat";
import Modal from "@/ui/modals/Modal";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import Image from "next/image";
import { patientApiRoutes } from "@/api/apiRoutes";
import { getCurrentWeekDates, weekFilterData } from "@/utils/constants";
import { useRouter } from "next/navigation";
import HeaderWithBackButton from "@/components/HeaderWithBackButton";
import { useTranslations } from "use-intl";

export default function FlahyRecoveryReports() {
  // local states
  const router = useRouter();
  const t = useTranslations();
  const initialFilter = JSON.stringify(getCurrentWeekDates());

  const [searchTerm, setSearchTerm] = useState("");
  const [reportList, setreportList] = useState([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [popupVisible, setPopupVisible] = useState(null);
  const [reportId, setReportId] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState(initialFilter);
  const [pageSize, setPageSize] = useState(10);
  const [pageIndex, setPageIndex] = useState(1);
  const [loading, setLoading] = useState(false);

  const weeklyFilterDropDownData = weekFilterData(t);

  // columns for report list table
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
                  {t("patientModule.download")}
                </button>
              )}
              <button
                onClick={() => setReportId(row.original.id)}
                className="block w-full px-4 py-2 text-left text-red-600 hover:bg-gray-100"
              >
                {t("patientModule.delete")}
              </button>
            </div>
          )}
        </div>
      ),
    },
  ];

  useEffect(() => {
    fetchReports();
  }, [pageIndex]);

  //functions

  // function to fecth all reports
  const fetchReports = async () => {
    try {
      // Parse selectedFilter to get the start and end dates
      const { start, end } = JSON.parse(selectedFilter);
      setLoading(true);
      const response = await fetchWrapper(
        `${patientApiRoutes.reportList}?page=${pageIndex}&limit=${pageSize}&search=${searchTerm}&from=${start}&to=${end}`
      );

      const { data, message, meta } = await response;
      if (data.length > 0) {
        setTotalRecords(meta?.total);
        setreportList(data);
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  // handling filterd data for searching
  const filteredData = (reportList ?? []).filter((item) =>
    item?.fileName?.toLowerCase()?.includes(searchTerm.toLowerCase())
  );

  const handlePageSizeChange = (newSize) => setPageSize(newSize);

  // Handler for page index change
  const handlePageChange = (newPageIndex) => setPageIndex(newPageIndex + 1);

  // code to delete report by id
  const handleDelete = async () => {
    try {
      const deleteRepostApiRequest = await fetchWrapper(
        `${patientApiRoutes.report}/${reportId}`,
        {
          method: "DELETE",
        }
      );
      const reportListClone = [...reportList];
      const findIndexToBeDeleted = reportListClone.findIndex(
        (report) => report.id === reportId
      );
      // only splice array when item is found
      if (findIndexToBeDeleted > -1) {
        // 2nd parameter means remove one item only
        reportListClone.splice(findIndexToBeDeleted, 1);
      }
      setreportList(reportListClone);
      toast.success(deleteRepostApiRequest?.message);
      setReportId(null);
    } catch (error) {
      toast.error(error.message || "Failed to delete.");
    }
  };

  // download report
  const handleDownloadReport = async (path) => {
    const pathArray = path.filePath.split("/");
    try {
      const response = await fetchWrapper(
        `${patientApiRoutes.downloadReports}/${pathArray[pathArray.length - 1]}`
      );
      // Convert the response to a Blob
      const blob = await response.blob();
      downloadBlob(blob, path.fileName);
      toast.success(t("patientModule.reportDownloadedSuccessfully"));
    } catch (error) {
      toast.error(error.message || "Failed to delete.");
    }
  };

  return (
    <div className="p-8">
      <HeaderWithBackButton heading={"Flahy Recovery Reports"} />
      <div className="bg-white p-4  rounded">
        <div className="flex items-center mt-4 space-x-4">
          <div className="flex gap-3 items-center bg-white rounded  text-black">
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="border rounded px-3 py-2"
            >
              {weeklyFilterDropDownData.map((filter, index) => {
                return (
                  <option key={`${index}-weekFilter`} value={filter.value}>
                    {filter.label}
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
