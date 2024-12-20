"use client";
import React, { useCallback, useEffect, useState } from "react";
import TableComponent from "@/utils/Table";
import fetchWrapper from "@/api/fetchWrapper";
import { formatDateToDDMMYYYY } from "@/utils/functions/dateFormat";
import Modal from "@/ui/modals/Modal";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import Image from "next/image";
import { downloadApi, patientApiRoutes } from "@/api/apiRoutes";
import {
  getCurrentWeekDates,
  localstorageKeys,
  weekFilterData,
} from "@/utils/constants";
import { useRouter } from "next/navigation";
import HeaderWithBackButton from "@/components/HeaderWithBackButton";
import { useTranslations } from "use-intl";
import ActionMenu from "@/components/shared/ActionMenu";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { toast } from "react-toastify";
import { downloadBlob } from "@/utils/functions/downloadFile";

export default function FlahyRecoveryReports() {
  // local states
  const router = useRouter();
  const t = useTranslations();
  const columnsT = useTranslations("AdminPatients.AdminPatientsTableColumns");
  const responseT = useTranslations("responses");
  const initialFilter = JSON.stringify(getCurrentWeekDates());

  const [searchTerm, setSearchTerm] = useState("");
  const [reportList, setreportList] = useState([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [reportId, setReportId] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState(initialFilter);
  const [pageSize, setPageSize] = useState(10);
  const [pageIndex, setPageIndex] = useState(1);
  const [loading, setLoading] = useState(true);

  const weeklyFilterDropDownData = weekFilterData(t);

  // columns for report list table
  const columns = [
    {
      Header: `${columnsT("reports")}`,
      accessor: "file_name",

      Cell: ({ value }) => {
        return value ? value : "File not uploaded yet";
      },
    },
    {
      Header: `${t("LAB.LAB_PATIENT.date")}`,
      accessor: "created_at",
      Cell: ({ value }) => formatDateToDDMMYYYY(value) || "--",
    },
    {
      Header: `${columnsT("action")}`,
      accessor: "action",
      Cell: ({ row }) => (
        <ActionMenu>
          <div className="popover-custom -left-[2px] table-popover absolute py-2 right-0 mt-2 w-[135px] bg-white shadow-lg rounded-lg z-10">
            {row.original.file_name && (
              <button
                onClick={() => handleDownloadReport(row.original)}
                className="flex items-center w-full gap-2 px-4 py-2 text-left text-[#5A6A85] hover:bg-gray-100 bg-white border-b border-[#DEE1E7]"
              >
                <Image
                  width={15}
                  height={15}
                  src="/images/downloadIcon.svg"
                  alt="Download Report"
                />
                {t("patientModule.download")}
              </button>
            )}
            <button
              onClick={() => setReportId(row.original.id)}
              className="flex items-center w-full gap-2 px-4 py-2 text-left text-textRed hover:bg-gray-100 bg-white"
            >
              <Image
                width={15}
                height={15}
                src="/images/deleteIcon.svg"
                alt="Delete Report"
              />
              {t("patientModule.delete")}
            </button>
          </div>
        </ActionMenu>
      ),
    },
  ];

  const fetchReports = useCallback(async () => {
    setLoading(true);
    try {
      const { start, end } = JSON.parse(selectedFilter);
      const response = await fetchWrapper(
        `${patientApiRoutes.reportList}?page=${pageIndex}&limit=${pageSize}&search=${searchTerm}&from=${start}&to=${end}`
      );

      const { data, message, meta } = await response;

      setTotalRecords(meta?.total);
      setreportList(data || []);
    } catch (error) {
      toast.error(error.message || `${responseT("error.catchError")}`);
    } finally {
      setLoading(false);
    }
  }, [selectedFilter, pageIndex, pageSize, searchTerm, responseT]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchReports();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [fetchReports]);

  // handling filterd data for searching
  const filteredData = (reportList ?? []).filter((item) =>
    item?.file_name?.toLowerCase()?.includes(searchTerm.toLowerCase())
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
        if (filteredData.length === 1 && pageIndex > 1) {
          setPageIndex((prev) => prev - 1);
        }
        reportListClone.splice(findIndexToBeDeleted, 1);
      }
      setreportList(reportListClone);
      toast.success(deleteRepostApiRequest?.message);
      setReportId(null);
    } catch (error) {
      toast.error(error.message || `${responseT("error.catchError")}`);
    }
  };

  // download report
  const handleDownloadReport = async (path) => {
    try {
      await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}${downloadApi.downloadReport}/${path?.id}`,
        {
          method: "GET", // Default method
          headers: {
            Authorization: `Bearer ${getCookieInClient(
              localstorageKeys.token
            )}`,
          },
        }
      )
        .then(async (res) => {
          // Convert the response to a Blob
          const blob = await res.blob();
          downloadBlob(blob, path.file_name);
          toast.success(t("patientModule.reportDownloadedSuccessfully"));
        })
        .catch((error) => {
          toast.error(error.message || `${responseT("error.catchError")}`);
        });
    } catch (error) {
      toast.error(error.message || `${responseT("error.catchError")}`);
    }
  };

  return (
    <div className="p-4">
      <HeaderWithBackButton
        heading={t("LAB.LAB_DASHBOARD.flahyRecoveryReports")}
      />
      <div className="bg-white p-4 rounded min-h-[calc(100vh-197px)]">
        <div className="flex flex-wrap gap-4 items-center bg-white mb-4 text-black justify-between">
          <div className="flex gap-3 items-center bg-white rounded  text-black">
            <select
              value={selectedFilter}
              onChange={(e) => {
                setSelectedFilter(e.target.value);
                setPageIndex(1);
              }}
              className="text-ms px-3 bg-[#F7F9FB] py-1 rounded h-10 focus:outline-none cursor-pointer"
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
          <div className="flex items-center gap-2 bg-[#F7F9FB] py-1 px-3 pe-5 max-w-[280px] w-full">
            <Image alt="Search Report" src="/images/search.svg" width={16} height={16} />
            <input
              type="text"
              placeholder={t("LAB.LAB_PATIENT.search")}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-base pr-3 py-1 border-none focus:outline-none bg-[#F7F9FB] text-black"
            />
          </div>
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
            pageSizeIndex={pageIndex}
          />
        </div>
      </div>
      <Modal show={!!reportId} onClose={() => setReportId(null)}>
        <ConfirmDeleteModal
          onClose={() => setReportId(null)}
          onConfirm={handleDelete}
          message={selectT("common.names.report")}
        />
      </Modal>
    </div>
  );
}
