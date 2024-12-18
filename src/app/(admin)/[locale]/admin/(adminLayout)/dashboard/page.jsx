"use client";

import fetchWrapper from "@/api/fetchWrapper";
import Modal from "@/ui/modals/Modal";
import TableComponent from "@/utils/Table";
import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import UploadTestReportForm from "@/components/admin/UploadReportForm";
import { toast } from "react-toastify";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import { formatDate } from "@/utils/functions/dateFormat";
import { downloadBlob } from "@/utils/functions/downloadFile";
import { adminApiRoutes } from "@/api/apiRoutes";
import downloadWrapper from "@/api/downloadReport";
import ActionMenu from "@/components/shared/ActionMenu";

export default function Dashboard() {
  const [showUploadReportModal, setShowUploadReportModal] = useState(false);
  const [data, setData] = useState([]);
  const [reportId, setReportId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [specimen, setSpecimen] = useState("");
  const t = useTranslations("AdminDashboard");
  const commonTranslations = useTranslations("");
  const actionT = useTranslations("common.actionButtons");
  const responseTranslation = useTranslations("responses");
  const specimenColumnsT = useTranslations("AdminDashboard.specimenColumns");
  const reportColumnsT = useTranslations("AdminDashboard.latestReportsColumns");

  const fetchAdminDashboard = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchWrapper(adminApiRoutes.dashboard);
      setData(data);
    } catch (error) {
      toast.error(error || `${responseTranslation("error.catchError")}`);
    } finally {
      setLoading(false);
    }
  }, [responseTranslation]);
  
  useEffect(() => {
    fetchAdminDashboard();
  }, [fetchAdminDashboard]);

  const specimenColumns = [
    {
      Header: `${specimenColumnsT("name")}`,
      accessor: "first_name",
      Cell: ({ value }) => (value ?? "") || "--",
    },
    {
      Header: `${specimenColumnsT("phoneNumber")}`,
      accessor: "contact",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${specimenColumnsT("date")}`,
      accessor: "created_at",
      Cell: ({ value }) => (value ? formatDate(value) : "--"),
    },
    {
      Header: `${specimenColumnsT("specimenID")}`,
      accessor: "specimenId",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${specimenColumnsT("customerFlahyID")}`,
      accessor: "flahybase_id",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: ``,
      accessor: "action",
      Cell: ({ row }) => (
        <div
          onClick={() => handleModalToggle(row?.original)}
          className='w-max text-green-600 cursor-pointer flex items-center gap-2 justify-start'>
          <Image
            width={12}
            height={12}
            src='/images/plus-green.svg'
            alt='Add Report'
          />{" "}
          {t("reportText")}
        </div>
      ),
    },
  ];
  const handleDownloadReport = async (path) => {
    try {
      const response = await downloadWrapper(
        `${adminApiRoutes.downloadReport}/${path?.id}`
      );
      // Convert the response to a Blob
      const blob = await response.blob();
      downloadBlob(blob, path.file_name);
      toast.success(`${responseTranslation("success.reportDownload")}`);
    } catch (error) {
      toast.error(
        error.message || `${responseTranslation("error.failedDownloadReport")}`
      );
    }
  };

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

  const reportColumns = [
    {
      Header: `${reportColumnsT("reports")}`,
      accessor: "file_name",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${reportColumnsT("date")}`,
      accessor: "created_at",
      Cell: ({ value }) => (value ? formatDate(value) : "--"),
    },
    {
      Header: `${reportColumnsT("specimenID")}`,
      accessor: "specimen_id",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${reportColumnsT("reportId")}`,
      accessor: "report_id",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${reportColumnsT("action")}`,
      accessor: "action",
      Cell: ({ row }) => (
        <ActionMenu>
          {/* <div className="relative"> */}
          <div className='popover-custom -left-[2px] table-popover absolute py-2 right-0 mt-2 w-[135px] bg-white shadow-lg rounded-lg z-10'>
            <ul>
              <li>
                {row.original.file_name && (
                  <button
                    onClick={() => handleDownloadReport(row.original)}
                    className='flex items-center w-full gap-2 px-4 py-2 text-left text-[#5A6A85] hover:bg-gray-100 bg-white border-b border-[#DEE1E7]'>
                    <Image
                      width={15}
                      height={15}
                      src='/images/downloadIcon.svg'
                      alt='Download Report'
                    />{" "}
                    {actionT('download')}
                  </button>
                )}
              </li>
              <li>
                {row.original.file_name && (
                  <button
                    onClick={() => handleShareReport(row.original)}
                    className='flex items-center w-full gap-2 px-4 py-2 text-left text-[#5A6A85] hover:bg-gray-100 bg-white border-b border-[#DEE1E7]'>
                    <Image
                      width={15}
                      height={15}
                      src='/images/shareIcon.svg'
                      alt='Share Report'
                    />{" "}
                    {actionT('share')}
                  </button>
                )}
              </li>
              <li>
                <button
                  onClick={() => setReportId(row.original.id)}
                  className='flex items-center w-full gap-2 px-4 py-2 text-left text-textRed hover:bg-gray-100 bg-white'>
                  <Image
                    width={15}
                    height={15}
                    src='/images/deleteIcon.svg'
                    alt='Delete Report'
                  />{" "}
                  {actionT('delete')}
                </button>
              </li>
            </ul>
          </div>
          {/* </div> */}
        </ActionMenu>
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
      toast.success(
        `${responseTranslation("success.deleted", { name: "Report" })}`
      );
      setReportId(null);
      fetchAdminDashboard();
    } catch (error) {
      toast.error(
        error.message || `${responseTranslation("error.failedDelete")}`
      );
    }
  };

  return (
    <div className=' bg-gray-100 p-4 space-y-4 '>
      {/* Stats Section */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-h-fit'>
        {[
          {
            title: `${t("patientsTitle")}`,
            value: `${data?.totalPatients ?? 0}`,
            color: "text-[#1BA78F]",
            logoSrc: "/images/dashboard-patient.svg",
          },
          {
            title: `${t("reportsTitle")}`,
            value: `${data?.totalReports ?? 0}`,
            color: "text-[#EAC51E]",
            logoSrc: "/images/dashboard-report.svg",
          },
          {
            title: `${t("partnersTitle")}`,
            value: `${data?.totalPartners ?? 0}`,
            color: "text-[#805F08]",
            logoSrc: "/images/dashboard-partners.svg",
          },
          {
            title: `${t("specimenTodayTitle")}`,
            value: `${data?.todaySample ?? 0}`,
            color: "text-[#3C338C]",
            logoSrc: "/images/dashboard-specimen.svg",
          },
        ].map((item) => (
          <div
            key={item.title}
            className='flex flex-col gap-2 bg-white p-4 rounded-lg'>
            <div className='flex  gap-2 justify-between items-center'>
              <h3
                className={`text-2xl xl:text-4xl font-semibold ${item.color}`}>
                {item.value}
              </h3>
              <Image
                src={item.logoSrc}
                alt='Logo'
                width={60}
                height={60}
                className='w-[60px] h-[60px] rounded-full'
              />
            </div>
            <p className='text-[#454F5F] font-medium'>{item.title}</p>
          </div>
        ))}
      </div>

      {/* Latest Specimens Section */}
      <div className='rounded-lg  bg-white rounded-lg p-4'>
        <div className='flex justify-between items-center mb-4'>
          <h2 className='text-lg font-bold text-black font-semibold'>
            {t("specimensTableheading")}
          </h2>
        </div>
        <TableComponent
          columns={specimenColumns}
          data={data?.latestSample ?? []}
          pageSize={10}
          showPagination={false}
          loading={loading}
        />
      </div>

      <div className='rounded-lg bg-white rounded-lg p-4 min-h-[calc(100vh-541px)]'>
        <div className='flex justify-between items-center mb-4'>
          <h2 className='text-lg font-bold text-black font-semibold'>
            {t("reportsTableHeading")}
          </h2>
        </div>
        <TableComponent
          columns={reportColumns}
          data={data?.latestReports ?? []}
          pageSize={4}
          showPagination={false}
          loading={loading}
        />
      </div>
      <Modal show={showUploadReportModal}>
        {
          <UploadTestReportForm
            onClose={handleModalToggle}
            specimen={specimen}
            setShowUploadReportModal={setShowUploadReportModal}
          />
        }
      </Modal>
      <Modal
        show={!!reportId}
        onClose={() => setReportId(null)}>
        <ConfirmDeleteModal
          onClose={() => setReportId(null)}
          onConfirm={handleDelete}
          message={commonTranslations("common.names.report")}
        />
      </Modal>
    </div>
  );
}
