"use client";

import { useCallback, useEffect, useState } from "react";
import TableComponent from "@/utils/Table";
import fetchWrapper from "@/api/fetchWrapper";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { getCurrentWeekDates, weekFilterData } from "@/utils/constants";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import Modal from "@/ui/modals/Modal";
import { toast } from "react-toastify";
import { formatDate } from "@/utils/functions/dateFormat";
import Image from "next/image";
import { adminApiRoutes } from "@/api/apiRoutes";
import { adminRoutes } from "@/utils/routes";
import ActionMenu from "@/components/shared/ActionMenu";
import debounce from "@/utils/debounce";

export default function PatientsList() {
  const t = useTranslations("AdminPatients");
  const selectT = useTranslations("");
  const columnsT = useTranslations("AdminPatients.AdminPatientsTableColumns");
  const responseTranslation = useTranslations("responses");
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [data, setData] = useState([]);
  const initialFilter = JSON.stringify(getCurrentWeekDates());
  const [selectedFilter, setSelectedFilter] = useState(initialFilter);
  const [isClient, setIsClient] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pageSize, setPageSize] = useState(10);
  const [pageIndex, setPageIndex] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [patientId, setPatientId] = useState(null);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const weeklyFilterDropDownData = weekFilterData(selectT);

  const updateSearchTerm = useCallback(
    debounce((term) => {
      setDebouncedSearchTerm(term);
    }, 500),
    []
  );

  useEffect(() => {
    setIsClient(true);
  }, []);
  const fetchPatients = useCallback(async () => {
    setLoading(true);
    try {
      // Parse selectedFilter to get the start and end dates
      const { start, end } = JSON.parse(selectedFilter);

      // Construct the API URL with the start and end dates as query parameters
      const apiUrl = `${adminApiRoutes.allPatients}?page=${pageIndex}&limit=${pageSize}&search=${searchTerm}&from=${start}&to=${end}`;

      const response = await fetchWrapper(apiUrl);
      const data = await response;
      setData(data?.data ?? []);
      setTotalRecords(data?.meta?.total ?? 0);
    } catch (error) {
      toast.error(error || `${responseTranslation("error.catchError")}`);
    } finally {
      setLoading(false);
    }
  }, [pageIndex, pageSize, debouncedSearchTerm, selectedFilter]);

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  const handlePageSizeChange = (newSize) => setPageSize(newSize);

  // Handler for page index change
  const handlePageChange = (newPageIndex) => setPageIndex(newPageIndex + 1);

  const handleDelete = async () => {
    try {
      const response = await fetchWrapper(
        `${adminApiRoutes.deletePatient}${patientId}`,
        {
          method: "DELETE",
        }
      );
      if (response.errors) {
        toast.error(response.errors[0]?.message);
        return;
      }
      toast.success(
        `${responseTranslation("success.deleted", { name: "Patient" })}`
      );
      setPatientId(null);
      setPageIndex(1);
      await fetchPatients();
    } catch (error) {
      toast.error(
        error.message || `${responseTranslation("error.failedDelete")}`
      );
    }
  };

  const columns = [
    {
      Header: `${columnsT("name")}`,
      accessor: "first_name",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${columnsT("joinedDate")}`,
      accessor: "created_at",
      Cell: ({ value }) => (value ? formatDate(value) : "--"),
    },
    {
      Header: `${columnsT("customerFlahyID")}`,
      accessor: "flahybase_id",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${columnsT("phone")}`,
      accessor: "contact",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${columnsT("reports")}`,
      accessor: "total_reports",
      Cell: ({ value }) => value || 0,
    },
    {
      Header: `${columnsT("action")}`,
      accessor: "action",
      Cell: ({ row }) => (
        <ActionMenu>
          <div className="relative">
            {/* <button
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
          </button> */}
            {/* {popupVisible === row.index && ( */}
            <div className="popover-custom -left-[2px] table-popover absolute p-2 right-0 mt-2 w-[135px] bg-white shadow-lg rounded-lg z-10">
              <ul>
                <li>
                  <button
                    onClick={() => setPatientId(row.original.id)}
                    className="flex items-center w-full gap-2 px-2 py-2 text-left text-textRed hover:bg-gray-100 bg-white"
                  >
                    <Image
                      width={10}
                      height={10}
                      src="/images/deleteIcon.svg"
                    />{" "}
                    Delete
                  </button>
                </li>
              </ul>
            </div>
            {/* )} */}
          </div>
        </ActionMenu>
      ),
    },
  ];

  const handleNewPatient = () => router.push(adminRoutes.addPatient);

  return (
    <div className="min-h-[calc(100vh-233px)] bg-gray-100 p-4">
      <div className="bg-white flex justify-between items-center mb-4 p-2 sm:p-8 rounded-lg">
        <h1 className="text-xl font-bold text-black">{t("heading")}</h1>
        <div>
          <button
            className="bg-primary flex items-center justify-center gap-1 px-4 py-[10px] font-semibold whitespace-nowrap w-full text-sm text-white rounded-md hover:bg-darkGreen"
            onClick={handleNewPatient}
          >
            <Image
              alt="FashyBase"
              title="FashyBase"
              width="13"
              height="13"
              className="w-[13px]"
              src="/images/plus.svg"
            />{" "}
            {t("addPatient")}
          </button>
        </div>
      </div>
      <div className="bg-white rounded-lg p-4 min-h-[calc(100vh-228px)]">
        {isClient && (
          <div className="flex justify-between items-center bg-white mb-2 text-black">
            <select
              value={selectedFilter}
              onChange={(e) => {
                setSelectedFilter(e.target.value);
                setPageIndex(1);
              }}
              className="text-ms px-3 py-2 bg-[#F7F9FB] py-1 rounded h-10 focus:outline-none"
            >
              {weeklyFilterDropDownData.map((item) => {
                return (
                  <option key={`week-${item.label}`} value={item.value}>
                    {item.label}
                  </option>
                );
              })}
            </select>
            <div className="flex items-center gap-2 bg-[#F7F9FB] py-1 px-3 max-w-[280px] w-full">
              <Image
                src="/images/search.svg"
                alt="search-icon"
                width={16}
                height={16}
              />
              <input
                type="text"
                placeholder={t("searchPatientText")}
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                  updateSearchTerm(e.target.value);
                  setPageIndex(1);
                }}
                className="w-full text-base pr-3 py-1 border-none focus:outline-none bg-[#F7F9FB] text-[#6C7074]"
              />
            </div>
          </div>
        )}
        <div className="all-patient-record bg-white rounded">
          <TableComponent
            columns={columns}
            data={data}
            searchTerm={searchTerm}
            pageSize={pageSize}
            onPageSizeChange={handlePageSizeChange}
            onPageChange={handlePageChange}
            showPagination={true}
            loading={loading}
            totalRecords={totalRecords}
          />
        </div>
      </div>
      <Modal show={!!patientId} onClose={() => setPatientId(null)}>
        <ConfirmDeleteModal
          onClose={() => setPatientId(null)}
          onConfirm={handleDelete}
          message="patient"
        />
      </Modal>
    </div>
  );
}
