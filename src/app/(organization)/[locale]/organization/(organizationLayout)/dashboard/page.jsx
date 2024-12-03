"use client";
import { useEffect, useState } from "react";
import TableComponent from "@/utils/Table";
import fetchWrapper from "@/api/fetchWrapper";
import { formatDateToDDMMYYYY } from "@/utils/functions/dateFormat";
import { toast } from "react-toastify";
import { labDashboard } from "@/actions/userLogin/checkLoginType";
import Image from "next/image";
import downloadWrapper from "@/api/downloadReport";
import { adminApiRoutes } from "@/api/apiRoutes";
import { downloadBlob } from "@/utils/functions/downloadFile";
import { useTranslations } from "next-intl";

export default function DashboardPage() {
  const t = useTranslations("LAB.LAB_DASHBOARD");
  const latestReadyReportsT = useTranslations("LAB.LAB_DASHBOARD.LATEST_READY_REPORTS");
  const pendingReportsT = useTranslations("LAB.LAB_DASHBOARD.PENDING_REPORTS");
  const responseTranslation = useTranslations("responses");
  const [loading, setLoading] = useState(false);
  const [readyReportsData, setReadyReportsData] = useState([]);
  const [pendingReportsData, setPendingReportsData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [dashboardData, setDashboardData] = useState({
    todaySample: 0,
    totalReports: 0,
    totalPatients: 0,
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const latestReadyReportsColumns = [
    {
      Header: `${latestReadyReportsT("name")}`,
      accessor: "first_name",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${latestReadyReportsT("sourceID")}`,
      accessor: "lab_sample_id",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${latestReadyReportsT("specimenID")}`,
      accessor: "specimen_id",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${latestReadyReportsT("date")}`,
      accessor: "createdAt",
      Cell: ({ value }) => formatDateToDDMMYYYY(value) || "--",
    },
    {
      Header: `${latestReadyReportsT("action")}`,
      accessor: "action",
      Cell: ({ row }) => (
        row.original.file_name && <button onClick={() => handleDownloadReport(row.original)} className="text-green-600">
          {t("downloadReport")}
        </button>
      ),
    },
  ];

  const pendingReportsColumns = [
    {
      Header: `${pendingReportsT("name")}`,
      accessor: "first_name",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${pendingReportsT("sourceID")}`,
      accessor: "lab_sample_id",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${pendingReportsT("specimenID")}`,
      accessor: "specimen_id",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${pendingReportsT("date")}`,
      accessor: "createdAt",
      Cell: ({ value }) => formatDateToDDMMYYYY(value) || "--",
    },
    // {
    //   Header: "Action",
    //   accessor: "action",
    //   Cell: ({ row }) => (
    //     row.original.file_name && <button onClick={() => handleDownloadReport(row.original)} className="text-green-600">
    //       Download Report
    //     </button>
    //   ),
    // },
  ];

  const fetchDashboard = async () => {
    setLoading(true);
    try {
      const response = await fetchWrapper(`/api/lab/dashboard`);
      if (response?.errors) {
        toast.error(response?.errors?.[0]?.message || error.message || "An error occurred!");
        return;
      }
      setDashboardData({
        todaySample: response.todaySample || 0,
        totalReports: response.totalReports || 0,
        totalPatients: response.totalPatients || 0,
      })
      setReadyReportsData(response?.latestReports || [])
      setPendingReportsData(response?.latestSample || [])
    } catch (error) {
      toast.error(error?.errors?.[0]?.message || error.message || "An error occurred!");
    } finally {
      setLoading(false);
    }
  };


  const handleDownloadReport = async (path) => {
    try {
      const response = await downloadWrapper(
        `${adminApiRoutes.downloadReport}/${path?.id}`
      );
      // Convert the response to a Blob
      const blob = await response.blob();
      downloadBlob(blob, path.first_name);
      // toast.success(t('success.reportDownload'));
    } catch (error) {
      toast.error(error.message || t("error.failedDelete"));
    }
  };

  return (
    <div className="min-h-[calc(100vh-77px] bg-gray-50">
      <div className="p-4 mx-auto">
        {/* Stats Section */}
        <div className="mb-4 p-4 bg-white rounded-lg">
          <h2 className="mb-6 text-lg font-semibold text-[#1B2C3F]">
            {t("dashboard")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-h-fit">
            {[
              {
                title: t("orderAddedToday"),
                value: dashboardData.todaySample,
                color: "text-[#3C338C]",
                logoSrc: "/images/dashboard-specimen.svg",
              },
              {
                title: t("flahyRecoveryReports"),
                value: dashboardData.totalReports,
                color: "text-[#EAC51E]",
                logoSrc: "/images/dashboard-report.svg",
              },
              {
                title: t("patients"),
                value: dashboardData.totalPatients,
                color: "text-[#805F08]",
                logoSrc: "/images/dashboard-partners.svg",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-2 bg-[#F9FAFC] p-4 rounded-lg"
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
        </div>

        {/* Latest Ready Reports Section */}
        <div className="mb-4 p-4 bg-white rounded-lg">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg text-black font-semibold">
              {t("latestReadyReports")}
            </h2>
            {/* <div className="flex items-center gap-2 bg-[#F7F9FB] py-1 px-3 pe-5 max-w-[280px] w-full">
              <img src="/images/search.svg" alt="Search" title="Search" />
              <input
                type="text"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="text-black w-full text-base pr-3 py-1 border-none focus:outline-none bg-[#F7F9FB]"
              />
            </div> */}
          </div>
          <TableComponent
            columns={latestReadyReportsColumns}
            data={readyReportsData}
            searchTerm={searchTerm}
            pageSize={10}
            showPagination={false}
            loading={loading}
          />
        </div>

        {/* Pending Reports Section */}
        <div className="p-4 bg-white rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-black">{t("pendingReports")}</h2>
            {/* <div className="flex items-center gap-2 bg-[#F7F9FB] py-1 px-3 pe-5 max-w-[280px] w-full">
              <Image
                src="/images/search.svg"
                alt="search-icon"
                width={16}
                height={16}
              />
              <input
                type="text"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="text-black w-full text-base pr-3 py-1 border-none focus:outline-none bg-[#F7F9FB]"
              />
            </div> */}
          </div>
          <TableComponent
            columns={pendingReportsColumns}
            data={pendingReportsData}
            searchTerm={searchTerm}
            showPagination={false}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
}
