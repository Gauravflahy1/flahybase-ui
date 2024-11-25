"use client";

import fetchWrapper from "@/api/fetchWrapper";
import Modal from "@/ui/modals/Modal";
import TableComponent from "@/utils/Table";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import UploadTestReportForm from "@/components/admin/UploadReportForm";
import { toast } from "react-toastify";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import { formatDateToDDMMYYYY } from "@/utils/functions/dateFormat";
import { downloadBlob } from "@/utils/functions/downloadFile";
import { deleteMessage } from "@/utils/constants";

export default function Dashboard() {
  const [searchSpecimens, setSearchSpecimens] = useState("");
  const [showUploadReportModal, setShowUploadReportModal] = useState(false);
  const [searchReports, setSearchReports] = useState("");
  const [data, setData] = useState([]);
  const [popupVisible, setPopupVisible] = useState(null); // Popup visibility state
  const [reportId, setReportId] = useState(null);
  const [specimen, setSpecimen] = useState("");
  const t = useTranslations("AdminDashboard");
  const specimenColumnsT = useTranslations("AdminDashboard.specimenColumns");
  const reportColumnsT = useTranslations("AdminDashboard.latestReportsColumns");

  useEffect(() => {
    fetchAdminDashboard();
  }, []);

  const fetchAdminDashboard = async () => {
    try {
      const data = await fetchWrapper(`/api/admin/dashboard`);
      setData(data);
    } catch (error) {
      console.error("Error during GET request:", error);
    }
  };

  const specimenColumns = [
    {
      Header: `${specimenColumnsT("name")}`,
      accessor: "user",
      Cell: ({ value }) =>
        (value?.first_name ?? "") + (value?.last_name ?? "") || "--",
    },
    {
      Header: `${specimenColumnsT("phoneNumber")}`,
      accessor: "user.contact",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${specimenColumnsT("date")}`,
      accessor: "createdAt",
      Cell: ({ value }) => (value ? formatDateToDDMMYYYY(value) : "--"),
    },
    {
      Header: `${specimenColumnsT("specimenID")}`,
      accessor: "specimenId",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${specimenColumnsT("customerFlahyID")}`,
      accessor: "user.flahybase_id",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${specimenColumnsT("action")}`,
      accessor: "action",
      Cell: ({ row }) => (
        <div
          onClick={() => handleModalToggle(row?.original)}
          className="text-green-600"
        >
          + {t("reportText")}
        </div>
      ),
    },
  ];
  const handleDownloadReport = async (path) => {
    const pathArray = path.filePath.split("/");
    try {
      const response = await fetchWrapper(
        `/api/report/downloads/reports/${pathArray[pathArray.length - 1]}`
      );
      // Convert the response to a Blob
      const blob = await response.blob();
      downloadBlob(blob, path.fileName);
      toast.success("Report downloaded successfully!");
    } catch (error) {
      toast.error(error.message || "Failed to delete.");
    }
  };

  const reportColumns = [
    {
      Header: `${reportColumnsT("reports")}`,
      accessor: "fileName",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${reportColumnsT("date")}`,
      accessor: "createdAt",
      Cell: ({ value }) => (value ? formatDateToDDMMYYYY(value) : "--"),
    },
    {
      Header: `${reportColumnsT("specimenID")}`,
      accessor: "specimenId",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${reportColumnsT("customerFlahyID")}`,
      accessor: "user",
      Cell: ({ value }) => value.flahybase_id || "--",
    },
    {
      Header: `${reportColumnsT("action")}`,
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
              <button className="block w-full px-4 py-2 text-left hover:bg-gray-100">
                Share
              </button>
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

  const handleModalToggle = (id) => {
    setSpecimen(id);
    setShowUploadReportModal((prev) => !prev);
  };

  const handleDelete = async () => {
    try {
      await fetchWrapper(`/api/report/${reportId}`, {
        method: "DELETE",
      });
      toast.success("Report deleted successfully!");
      setReportId(null);
      fetchAdminDashboard();
    } catch (error) {
      toast.error(error.message || "Failed to delete.");
    }
  };
  const filteredLatestSpecimens = (data?.latestSample ?? []).filter((item) =>
    item?.specimenId?.toLowerCase()?.includes(searchSpecimens.toLowerCase())
  );
  
  const filteredLatestReports = (data?.latestReports ?? []).filter((item) =>
    item?.specimenId?.toLowerCase()?.includes(searchReports.toLowerCase())
  );

  return (
    <div className="h-screen bg-gray-100 p-4 space-y-6">
      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-h-fit">
        {[
          {
            title: `${t("patientsTitle")}`,
            value: `${data?.totalPatients ?? 0}`,
            color: "text-green-600",
            logoSrc: "/images/dashboard-patient.svg",
          },
          {
            title: `${t("reportsTitle")}`,
            value: `${data?.totalReports ?? 0}`,
            color: "text-yellow-600",
            logoSrc: "/images/dashboard-report.svg",
          },
          {
            title: `${t("partnersTitle")}`,
            value: `${data?.totalPartners ?? 0}`,
            color: "text-blue-600",
            logoSrc: "/images/dashboard-partners.svg",
          },
          {
            title: `${t("specimenTodayTitle")}`,
            value: `${data?.todaySample ?? 0}`,
            color: "text-purple-600",
            logoSrc: "/images/dashboard-specimen.svg",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="flex flex-col gap-2 bg-white p-4 rounded-md"
          >
            <div className="flex  gap-2 justify-between items-center">
              <h3
                className={`text-2xl xl:text-4xl font-semibold ${item.color}`}
              >
                {item.value}
              </h3>
              <Image
                src={item.logoSrc}
                alt="Logo"
                width={60}
                height={60}
                className="w-[60px] h-[60px] rounded-full"
              />
            </div>
            <p className="text-[#454F5F] font-medium">{item.title}</p>
          </div>
        ))}
      </div>

      {/* Latest Specimens Section */}
      <div className="rounded-lg border bg-white rounded-md p-4 max-h-1/3">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-black font-semibold">
            {t("specimensTableheading")}
          </h2>
          <div className="flex items-center gap-2 bg-[#F7F9FB] py-1 px-3 max-w-[325px] w-full">
            <Image
              src="/images/search.svg"
              alt="dots-icon"
              width={16}
              height={16}
            />
            <input
              type="search"
              placeholder={t("searchText")}
              value={searchSpecimens}
              onChange={(e) => setSearchSpecimens(e.target.value)}
              className="w-full text-sm pr-3 py-2 border-none focus:outline-none bg-[#F7F9FB] text-[#6C7074]"
            />
          </div>
        </div>
        <TableComponent
          columns={specimenColumns}
          data={filteredLatestSpecimens ?? []}
          searchTerm={searchSpecimens}
          pageSize={10}
          // showPagination={false}
        />
      </div>

      <div className="rounded-lg border bg-white rounded-md p-4 max-h-1/3">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-black font-semibold">
            {t("reportsTableHeading")}
          </h2>
          <div className="flex items-center gap-2 bg-[#F7F9FB] py-1 px-3 max-w-[325px] w-full">
            <Image
              src="/images/search.svg"
              alt="dots-icon"
              width={16}
              height={16}
            />
            <input
              type="search"
              placeholder={t("searchText")}
              value={searchReports}
              onChange={(e) => setSearchReports(e.target.value)}
              className="w-full text-sm pr-3 py-2 border-none focus:outline-none bg-[#F7F9FB] text-[#6C7074]"
            />
          </div>
        </div>
        <TableComponent
          columns={reportColumns}
          data={filteredLatestReports ?? []}
          searchTerm={searchReports}
          pageSize={4}
          // showPagination={false}
        />
      </div>
      <Modal show={showUploadReportModal}>
        {
          <UploadTestReportForm
            onClose={handleModalToggle}
            specimen={specimen}
          />
        }
      </Modal>
      <Modal show={!!reportId} onClose={() => setReportId(null)}>
        <ConfirmDeleteModal
          onClose={() => setReportId(null)}
          onConfirm={handleDelete}
          message={deleteMessage.report}
        />
      </Modal>
    </div>
  );
}
