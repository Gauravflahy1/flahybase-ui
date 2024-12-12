"use client";

import { useCallback, useEffect, useState } from "react";
import TableComponent from "@/utils/Table";
import fetchWrapper from "@/api/fetchWrapper";
import { useTranslations } from "next-intl";
import { activeFilterType, filterReport, getCurrentWeekDates, weekFilterData } from "@/utils/constants";
import Modal from "@/ui/modals/Modal";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import { toast } from "react-toastify";
import Image from "next/image";
import { downloadBlob } from "@/utils/functions/downloadFile";
import { formatDate } from "@/utils/functions/dateFormat";
import { adminApiRoutes } from "@/api/apiRoutes";
import downloadWrapper from "@/api/downloadReport";
import ActionMenu from "@/components/shared/ActionMenu";
import debounce from "@/utils/debounce";
import FilterIcon from "@/components/shared/Filter";
import SelectFilter from "@/ui/form/SelectFilter";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";

export default function AllPatientsReport() {
  const t = useTranslations("AdminReports");
  const selectT = useTranslations("");
  const actionT = useTranslations("common.actionButtons");
  const responseTranslation = useTranslations("responses");
  const reportColumnst = useTranslations("AdminDashboard.latestReportsColumns");
  const [searchTerm, setSearchTerm] = useState("");
  const initialFilter = JSON.stringify(getCurrentWeekDates());
  const [selectedFilter, setSelectedFilter] = useState(initialFilter);
  const [reportFilter, setReportFilter] = useState("");
  const [isClient, setIsClient] = useState(false);
  const [data, setData] = useState([]);
  const [pageSize, setPageSize] = useState(10);
  const [pageIndex, setPageIndex] = useState(1);
  const [reportId, setReportId] = useState(null);
  const [totalRecords, setTotalRecords] = useState(0);
  const [loading, setLoading] = useState(false);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const weeklyFilterDropDownData = weekFilterData(selectT);
  const filterReportData = filterReport(selectT);
  const [loadingPendingReport, setLoadingPendingReport] = useState(false);


  useEffect(() => {
    setIsClient(true);
  }, []);

  const updateSearchTerm = useCallback(
    debounce((term) => {
      setDebouncedSearchTerm(term);
    }, 500),
    []
  );

  const fetchReports = useCallback(async () => {
    setLoading(true);
    const { start, end } = JSON.parse(selectedFilter);
    try {
      const response = await fetchWrapper(
        `/api/report/report-list?page=${pageIndex}&limit=${pageSize}&search=${searchTerm}&from=${start}&to=${end}${reportFilter.length > 0 ? `&filter=${reportFilter}` : ""}`
      );
      const data = await response;
      setData(data?.data ?? []);
      setTotalRecords(data?.meta?.total ?? 0);
    } catch (error) {
      toast.error(error || `${responseTranslation("error.catchError")}`); // Handle any errors
    } finally {
      setLoading(false);
    }
  }, [pageIndex, pageSize, debouncedSearchTerm, selectedFilter, reportFilter]);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  const handlePageSizeChange = (newSize) => setPageSize(newSize);

  // Handler for page index change
  const handlePageChange = (newPageIndex) => setPageIndex(newPageIndex + 1);

  const handleDelete = async () => {
    try {
      await fetchWrapper(`/api/report/${reportId}`, {
        method: "DELETE",
      });
      toast.success(
        `${responseTranslation("success.deleted", { name: "Report" })}`
      );
      setReportId(null);
      if (data.length === 1 && pageIndex > 1) {
        setPageIndex((prev) => prev - 1);
      }
      await fetchReports();
    } catch (error) {
      toast.error(
        error.message || `${responseTranslation("error.failedDelete")}`
      );
    }
  };

  const handleDownloadReport = async (path) => {
    try {
      const response = await downloadWrapper(
        `${adminApiRoutes.downloadReport}/${path?.id}`
      );
      // Convert the response to a Blob
      const blob = await response.blob();
      downloadBlob(blob, path.file_name);
    } catch (error) {
      toast.error(error.message || t("error.failedDownloadReport"));
    }
  };

  const reportColumns = [
    {
      Header: `${reportColumnst("reports")}`,
      accessor: "file_name",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${reportColumnst("date")}`,
      accessor: "created_at",
      Cell: ({ value }) => (value ? formatDate(value) : "--"),
    },
    {
      Header: `${reportColumnst("specimenID")}`,
      accessor: "specimen_id",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${reportColumnst("reportId")}`,
      accessor: "report_id",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${reportColumnst("action")}`,
      accessor: "action",
      Cell: ({ row }) => (
        <ActionMenu>
          <div className="popover-custom -left-[2px] table-popover absolute py-2 right-0 mt-2 w-[135px] bg-white shadow-lg rounded-lg z-10">
            <ul>
              <li>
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
                    />{" "}
                    {actionT('download')}
                  </button>
                )}
              </li>
              <li>
                {row.original.file_name && (
                  <button
                    onClick={() => handleShareReport(row.original)}
                    className="flex items-center w-full gap-2 px-4 py-2 text-left text-[#5A6A85] hover:bg-gray-100 bg-white border-b border-[#DEE1E7]"
                  >
                    <Image
                      width={15}
                      height={15}
                      src="/images/shareIcon.svg"
                      alt="Share Report"
                    />{" "}
                    {actionT('share')}
                  </button>
                )}
              </li>
              <li>
                <button
                  onClick={() => setReportId(row.original.id)}
                  className="flex items-center w-full gap-2 px-4 py-2 text-left text-textRed hover:bg-gray-100 bg-white"
                >
                  <Image
                    width={15}
                    height={15}
                    src="/images/deleteIcon.svg"
                    alt="Delete Report"
                  />{" "}
                  {actionT('delete')}
                </button>
              </li>
            </ul>
          </div>
        </ActionMenu>
      ),
    },
  ];

  const handleShareReport = async (path) => {
    try {
      const response = await downloadWrapper(
        `${adminApiRoutes.downloadReport}/${path.id}`
      );

      const blob = await response.blob();

      // Step 2: Create a file from the Blob
      const fileName = path.file_name; // Customize the file name as needed
      const file = new File([blob], fileName, { type: blob.type });

      // Step 3: Check if Web Share API supports file sharing
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: "Download Report",
          text: "Here's the report you requested.",
          files: [file],
        });
      } else {
        // Fallback: Open the file in a new tab if sharing isn't supported
        const blobUrl = URL.createObjectURL(blob);
        window.open(blobUrl, "_blank");
      }
    } catch (error) {
      toast.error(
        error.message || `${responseTranslation("error.failedOpenReport")}`
      );
    }
  };

  const handleExportReport = async () => {
    setLoadingPendingReport(true)
    const { start, end } = JSON.parse(selectedFilter);
    try {
      const response = await downloadWrapper(
        `${adminApiRoutes.exportReports}?from=${start}&to=${end}`
      );
      if (!response.ok) {
        const data = await response.json()
        toast.error(data.message || responseTranslation("error.failedDownloadReport"))
        return
      }
      // Convert the response to a Blob
      const blob = await response.blob();
      downloadBlob(blob, 'pending_reports');
    } catch (error) {
      toast.error(error.message || responseTranslation("error.failedDownloadReport"));
    }
    finally {
      setLoadingPendingReport(false)
    }
  };

  return (
    <div className="min-h-[calc(100vh-77px)] bg-gray-100 p-4">
      <div className="bg-white flex justify-between items-center mb-4 p-2 sm:p-8 rounded-lg">
        <h1 className="text-xl font-bold text-black">{t("heading")}</h1>
      </div>
      <div className="bg-white rounded-lg p-4 min-h-[calc(100vh-232px)]">
        {isClient && (
          <div className="flex flex-wrap gap-4 items-center bg-white mb-4 text-black justify-between">
            <div className="flex flex-wrap gap-2 items-center">
              <FilterIcon />
              <SelectFilter
                options={weeklyFilterDropDownData}
                selectedValue={selectedFilter}
                onChange={(value) => {
                  setSelectedFilter(value);
                  setPageIndex(1);
                }}
              />
              <SelectFilter
                options={filterReportData}
                selectedValue={reportFilter}
                onChange={(value) => {
                  setReportFilter(value);
                  setPageIndex(1);
                }}
              />

            </div>
            <div className="flex gap-2">
              {reportFilter == activeFilterType[reportFilter] &&
                <PrimaryButton disabled={loadingPendingReport} onClick={handleExportReport} >
                  {loadingPendingReport ? <CircularProgressLoader /> : <div className="flex gap-2">
                    <Image
                      src='/images/download-report-icon.svg'
                      width={20}
                      height={20}
                    />
                    <div>
                      {t('allPendingReport')}
                    </div>
                  </div>}
                </PrimaryButton>
              }
              <div className="flex items-center gap-2 bg-[#F7F9FB] py-1 px-3 pe-5 max-w-[280px] w-full">
                <Image
                  src="/images/search.svg"
                  alt="search-icon"
                  width={16}
                  height={16}
                />
                <input
                  type="text"
                  placeholder={t("searchReportText")}
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    updateSearchTerm(e.target.value);
                    setPageIndex(1);
                  }}
                  className="text-black w-full text-base	pr-3 py-1 border-none focus:outline-none bg-[#F7F9FB]"
                />
              </div>
            </div>


          </div>
        )}

        <div className="bg-white">
          <TableComponent
            columns={reportColumns}
            data={data}
            searchTerm={searchTerm}
            pageSize={pageSize}
            onPageSizeChange={handlePageSizeChange}
            onPageChange={handlePageChange}
            showPagination={true}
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
          message="report"
        />
      </Modal>
    </div>
  );
}
