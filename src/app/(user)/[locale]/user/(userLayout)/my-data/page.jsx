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
  weekFilterData,
} from "@/utils/constants";
import { toast } from "react-toastify";
import { downloadBlob } from "@/utils/functions/downloadFile";
import { getCookieInClient } from "@/utils/functions/getCookieInClient";
import { useTranslations } from "next-intl";
import ActionMenu from "@/components/shared/ActionMenu";
import Image from "next/image";

export default function MyData({ type = 'list', refresh, searchTerm }) {
  //hooks
  const t = useTranslations("");

  //local states
  const [myDataList, setMyDataList] = useState([]);
  const [reportId, setReportId] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState(
    JSON.stringify(getCurrentWeekDates())
  );
  const [pageSize, setPageSize] = useState(10);
  const [pageIndex, setPageIndex] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [loading, setLoading] = useState(false);

  const weeklyFilterDropDownData = weekFilterData(t);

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
  }, [type, refresh]); // Add refresh to dependencies

  // handle filtered data  serached by name
  const filteredData = (myDataList ?? []).filter((item) =>
    item?.file_name?.toLowerCase()?.includes(searchTerm.toLowerCase())
  );

  // functions for download report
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
      {/* <HeaderWithBackButton
        heading={t("patientModule.myData")}
        displayAddReport={true}
      /> */}
      <div className="bg-white p-4 rounded min-h-[calc(100vh-221px)]">
        <div className="flex flex-wrap gap-4 justify-between items-center bg-white mb-2 text-black">
          {/* <div className="flex gap-3 items-center bg-white rounded  text-black">
            <select
              value={selectedFilter}
              onChange={(e) => {
                setSelectedFilter(e.target.value);
                setPageIndex(1);
              }}
              className="text-ms px-3 bg-[#F7F9FB] py-1 rounded h-10 focus:outline-none"
            >
              {weeklyFilterDropDownData.map((filter, index) => {
                return (
                  <option key={`${index}-weekFilterData`} value={filter.value}>
                    {filter.label}
                  </option>
                );
              })}
            </select>
          </div> */}

          {/* <div className="flex items-center gap-2 bg-[#F7F9FB] py-1 px-3 max-w-[280px] w-full">
            <svg
              width="20"
              height="21"
              viewBox="0 0 20 21"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.49935 2.26367C4.28756 2.26367 1.66602 4.88521 1.66602 8.097C1.66602 11.3088 4.28756 13.9303 7.49935 13.9303C8.95601 13.9303 10.2869 13.387 11.3112 12.498L11.666 12.8529V13.9303L16.666 18.9303L18.3327 17.2637L13.3327 12.2637H12.2552L11.9004 11.9089C12.7894 10.8845 13.3327 9.55367 13.3327 8.097C13.3327 4.88521 10.7111 2.26367 7.49935 2.26367ZM7.49935 3.93034C9.8104 3.93034 11.666 5.78595 11.666 8.097C11.666 10.4081 9.8104 12.2637 7.49935 12.2637C5.18829 12.2637 3.33268 10.4081 3.33268 8.097C3.33268 5.78595 5.18829 3.93034 7.49935 3.93034Z"
                fill="#454F5F"
              />
            </svg>
            <input
              type="text"
              placeholder={t("AdminDashboard.searchText")}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-base pr-3 py-1 border-none focus:outline-none bg-[#F7F9FB] text-[#6C7074]"
            />
          </div> */}
        </div>
        <div className="mt-4">
          {type == 'list' ?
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
            :
            <div className='w-[1003px] flex gap-4 flex-wrap'>
              {filteredData.map(item => (
                <div key={item.id} className='flex flex-col rounded-lg font-medium bg-[#F9FAFC] w-[321px] h-[245px] p-2'>
                  <div className='flex justify-between items-center'>
                    <div>
                      {item.file_name}
                    </div>
                    <ActionMenu>
                      {
                        <div className="popover-custom -left-[2px] table-popover absolute py-2 right-0 mt-2 w-[135px] bg-white shadow-lg rounded-lg z-10">
                          {item.file_name && (
                            <button
                              onClick={() => handleDownloadReport(item)}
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
                            onClick={() => setReportId(item.id)}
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
                  </div>
                  <div className='flex-grow max-w-[295px] min-h-[154px] bg-white m-2'></div>
                  <div>
                    {formatToCustomDate(item.created_at) ?? "--"}
                  </div>
                </div>
              ))}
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
