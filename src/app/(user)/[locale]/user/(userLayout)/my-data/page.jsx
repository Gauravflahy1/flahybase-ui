"use client";
import TableComponent from "@/utils/Table";
import React, { useCallback, useEffect, useState } from "react";
import "../../user.css";
import fetchWrapper from "@/api/fetchWrapper";
import { formatToCustomDate } from "@/utils/functions/dateFormat";
import { downloadApi, patientApiRoutes } from "@/api/apiRoutes";
import Modal from "@/ui/modals/Modal";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import {
  getCurrentWeekDates,
  localstorageKeys,
} from "@/utils/constants";
import { toast } from "react-toastify";
import { downloadBlob } from "@/utils/functions/downloadFile";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { useTranslations } from "next-intl";
import ActionMenu from "@/components/shared/ActionMenu";
import Image from "next/image";
import CircularProgressLoader from "@/ui/loaders/CircularProgress";
import downloadWrapper from "@/api/downloadReport";
import CommonActionMenu from "@/components/shared/CommonActionMenu";

export default function MyData({ type = 'list', refresh, searchTerm,onUploadComplete }) {
  //hooks
  const t = useTranslations("");
  //local states
  const [myDataList, setMyDataList] = useState([]);
  const [reportId, setReportId] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState(
    JSON.stringify(getCurrentWeekDates())
  );
  const [pageIndex, setPageIndex] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [loading, setLoading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    setPageSize(totalRecords)
  }, [totalRecords])

  // columns for my data list table
  const columns = [
    {
      Header: t("AdminDashboard.latestReportsColumns.reports"),
      accessor: "file_name",
    },
    {
      Header: t("AdminDashboard.latestReportsColumns.date"),
      accessor: "created_at",
      Cell: ({ value }) => formatToCustomDate(value) || "--",
    },
    {
      Header: t("AdminDashboard.latestReportsColumns.action"),
      accessor: "action",
      Cell: ({ row }) => (
        <ActionMenu>
          {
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
          }
        </ActionMenu>
      ),
    },
  ];

  const fetchMyData = useCallback(async () => {
    try {
      setLoading(true);
      const { start, end } = JSON.parse(selectedFilter || "");

      const response = await fetchWrapper(
        `${patientApiRoutes.myData}?page=${pageIndex}&limit=${pageSize}&search=${searchTerm}&from=${start}&to=${end}`
      );
      const { data, message, meta } = await response;

      setMyDataList(data || []);
      setTotalRecords(meta?.total);
    } catch (e) {
      toast.error(e.message || `${t("error.catchError")}`)
    } finally {
      setLoading(false);
    }
  }, [pageIndex, pageSize, searchTerm, selectedFilter, t]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchMyData();
    }, 500);

    return () => clearTimeout(timeoutId); // Clean up the timeout on unmount or when dependencies change
  }, [fetchMyData]);

  useEffect(() => {
    fetchMyData(); // Call the fetch function to refresh data
  }, [refresh]); // Add refresh to dependencies

  // handle filtered data  serached by name
  const filteredData = (myDataList ?? []).filter((item) =>
    item?.file_name?.toLowerCase()?.includes(searchTerm.toLowerCase())
  );

  // functions for download report
  const handleDownloadReport = async (path) => {
    if (isDownloading) return;
    try {
      setIsDownloading(true);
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
        .catch((err) => {
          console.log(err);
        });
    } catch (error) {
      toast.error(error.message || "Failed to delete.");
    } finally {
      setIsDownloading(false);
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
      const myDataClone = [...filteredData];
      const findIndexToBeDeleted = myDataClone.findIndex(
        (report) => report.id === reportId
      );
      if (findIndexToBeDeleted > -1) {
        // only splice array when item is found
        if (filteredData.length === 1 && pageIndex > 1) {
          setPageIndex((prev) => prev - 1);
        }

        myDataClone.splice(findIndexToBeDeleted, 1); // 2nd parameter means remove one item only
      }
      onUploadComplete()
      setMyDataList(myDataClone);
      toast.success(deleteReportApiRequest.message);
      setReportId(null);
    } catch (error) {
      toast.error(error.message || "Failed to delete.");
    }
  };

  const handlePageSizeChange = (newSize) => setPageSize(newSize);

  // Handler for page index change
  const handlePageChange = (newPageIndex) => setPageIndex(newPageIndex + 1);
  const handleShareReport = async (path) => {
    try {
      const response = await downloadWrapper(
        `${patientApiRoutes.downloadReports}/${path.id}`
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

  return (
    <div className="">
      {isDownloading && (
        <div
          className={`bg-[#F9FAFC] text-black p-4 fixed top-14 right-5 m-4 z-50 rounded-lg shadow-lg flex items-center gap-2 transition-all duration-300 ease-in-out`}
        >
          <div>
            {t("LAB.LAB_DASHBOARD.downloadingReport")}
          </div>
        </div>
      )}
      <div className="  min-h-[calc(100vh-221px)]">
        <div className="mt-4">
          {type == 'list' ?
            <>
              <div className="lg:p-6  w-full">
                <div className=" md:block hidden">
                  {loading ? <div>
                    <CircularProgressLoader color="green" />
                  </div> :
                    <table className="min-w-full md:divide-y md:divide-[#E0E7ED]">
                      <thead className="bg-gray-50 t-head-mobile">
                        <tr>
                          <th
                            scope="col"
                            className="px-6 py-4 text-left text-[#4B5564] text-lg font-semibold"
                          >
                            {t("AdminDashboard.latestReportsColumns.files")}
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-4 text-left text-[#4B5564] text-lg font-semibold"
                          >
                            {t("AdminDashboard.latestReportsColumns.date")}
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-4 text-left text-[#4B5564] text-lg font-semibold"
                          >
                            {t("AdminDashboard.latestReportsColumns.action")}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-[#E0E7ED]">
                        {filteredData.length > 0 ?
                          <>
                            {filteredData.map((file, index) => (
                              <tr key={`report-table-${index}`}>
                                <td className="max-w-[85%] px-6 py-5 text-lg font-medium text-black whitespace-nowrap overflow-hidden text-ellipsis">
                                  {file.file_name}
                                  <p className="md:hidden block font-normal text-sm">Jun24,2024</p>
                                </td>
                                <td className="px-6 py-5 text-lg font-medium text-black">
                                  {formatToCustomDate(file.created_at) ?? "--"}
                                </td>
                                <td className="px-6 py-5 text-lg font-medium text-black flex items-center gap-5">
                                  <CommonActionMenu
                                    file={file}
                                    handleDownload={() => handleDownloadReport(file)}
                                    handleShare={() => handleShareReport(file)}
                                    handleDelete={() => setReportId(file.id)}
                                    isDownloading={isDownloading}
                                    t={t}
                                  />
                                  <button disabled={isDownloading} className={`${isDownloading ? 'cursor-not-allowed' : 'cursor-pointer'} `} onClick={() => handleDownloadReport(file)}>
                                    <Image
                                      height={20}
                                      width={20}
                                      src="/images/download-icon.svg"
                                      alt="download report"
                                    />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </> : <div className="flex justify-center items-center pt-2">
                            {t("TableComponent.noDataFound")}
                          </div>}
                      </tbody>
                    </table>}
                </div>

                {/* mobile view table start */}

                <div className="md:hidden block">
                  {loading ? <div>
                    <CircularProgressLoader color="green" />
                  </div> :
                    <table className="min-w-full md:divide-y md:divide-[#E0E7ED]">
                      <tbody className="bg-white divide-y divide-[#E0E7ED]">
                        {filteredData.length > 0 ?
                          <>
                            {filteredData.map((file, index) => (
                              <tr key={`report-table-${index}`}>
                                <td className="image-name-mobile px-2 py-5 text-lg font-medium text-black whitespace-nowrap overflow-hidden text-ellipsis">
                                  {file.file_name}fdsfsdfdsfdsfdsfdsfdsfdsfdsfdsfdsfdsfdsfdsfdsf
                                  <p className="md:hidden block font-normal text-sm">{formatToCustomDate(file.created_at) ?? "--"}</p>
                                </td>
                                <td className="px-2 py-5 text-lg font-medium text-black flex items-center gap-5">
                                  <CommonActionMenu
                                    file={file}
                                    handleDownload={() => handleDownloadReport(file)}
                                    handleShare={() => handleShareReport(file)}
                                    handleDelete={() => setReportId(file.id)}
                                    isDownloading={isDownloading}
                                    t={t}
                                  />
                                  <button disabled={isDownloading} className={`${isDownloading ? 'cursor-not-allowed' : 'cursor-pointer'} `} onClick={() => handleDownloadReport(file)}>
                                    <Image
                                      height={20}
                                      width={20}
                                      src="/images/download-icon.svg"
                                      alt="download report"
                                    />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </> : <div>
                            {t("TableComponent.noDataFound")}
                          </div>}
                      </tbody>
                    </table>}
                </div>
                {/* mobile view table end */}

              </div>
            </>
            :
            <div>
              {filteredData.length > 0 ? <div className='w-full grid lg:grid-cols-4 grid-cols-2 md:gap-x-5 gap-x-2 gap-y-5'>
                {filteredData.map(item => (
                  <div key={item.id} className='flex flex-col rounded-lg font-medium bg-[#F9FAFC] md:h-[245px] h-[200px] p-2 grid-type-box'>
                    <div className='flex justify-between items-center'>
                      <div className="max-w-[88%] pl-3 md:text-sm text-[12px] whitespace-nowrap overflow-hidden text-ellipsis">
                        {item.file_name}
                      </div>
                      <CommonActionMenu
                        file={item}
                        handleDownload={() => handleDownloadReport(item)}
                        handleShare={() => handleShareReport(item)}
                        handleDelete={() => setReportId(item.id)}
                        isDownloading={isDownloading}
                        t={t}
                      />
                    </div>
                    <div className='flex-grow max-w-[295px] md:min-h-[154px] min-h-[110px]  bg-white m-2'>
                      {item.report_url && <img className='w-full h-full'
                        src={item.report_url.replace(/\s+/g, "")}
                        alt="report"
                      />}
                    </div>
                    <div className="text-[#5A6A85] pl-3 md:text-sm text-[12px]">
                      {formatToCustomDate(item.created_at) ?? "--"}
                    </div>
                  </div>
                ))}
              </div> : <div className="flex w-full justify-center items-center">
                {t("TableComponent.noDataFound")}
              </div>}
            </div>
          }
        </div>
      </div>

      <Modal show={!!reportId} onClose={() => setReportId(null)}>
        <ConfirmDeleteModal
          onClose={() => setReportId(null)}
          onConfirm={handleDelete}
          message={t("common.names.report")}
        />
      </Modal>



    </div>
  );
}
