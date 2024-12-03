"use client";

import { useCallback, useEffect, useState } from "react";
import TableComponent from "@/utils/Table"; // Update with the correct path
import fetchWrapper from "@/api/fetchWrapper";
import { useTranslations } from "next-intl";
import { getCurrentWeekDates, weekFilterData } from "@/utils/constants";
import Modal from "@/ui/modals/Modal";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import { toast } from "react-toastify";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { adminApiRoutes } from "@/api/apiRoutes";
import { adminRoutes } from "@/utils/routes";
import ActionMenu from "@/components/shared/ActionMenu";
import debounce from "@/utils/debounce";

export default function PatientsList() {
  const router = useRouter();
  const t = useTranslations("AdminPartners");
  const actionT = useTranslations("common.actionButtons");
  const selectT = useTranslations("");
  const responseTranslation = useTranslations("responses");
  const partnerColumnT = useTranslations(
    "AdminPartners.AdminPartnersTableColumns"
  );
  const [searchTerm, setSearchTerm] = useState("");
  const initialFilter = JSON.stringify(getCurrentWeekDates());
  const [selectedFilter, setSelectedFilter] = useState(initialFilter);
  const [isClient, setIsClient] = useState(false);
  const [data, setData] = useState([]);
  const [pageSize, setPageSize] = useState(10);
  const [pageIndex, setPageIndex] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [partnerId, setPartnerId] = useState(null);
  const [loading, setLoading] = useState(false);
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

  const fetchPartners = useCallback(async () => {
    setLoading(true);
    const { start, end } = JSON.parse(selectedFilter);
    try {
      const response = await fetchWrapper(
        `${adminApiRoutes.allPartners}?page=${pageIndex}&limit=${pageSize}&search=${searchTerm}&from=${start}&to=${end}`
      );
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
    fetchPartners();
  }, [fetchPartners]);

  const handleDelete = async () => {
    try {
      await fetchWrapper(`${adminApiRoutes.deletePartner}${partnerId}`, {
        method: "DELETE",
      });
      toast.success(
        `${responseTranslation("success.deleted", { name: "Partner" })}`
      );
      setPartnerId(null);
      fetchPartners();
    } catch (error) {
      toast.error(
        error.message || `${responseTranslation("error.failedDelete")}`
      );
    }
  };

  const columns = [
    {
      Header: `${partnerColumnT("partner")}`,
      accessor: "name",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${partnerColumnT("patients")}`,
      accessor: "patient_count",
      Cell: ({ value }) => value || 0,
    },
    {
      Header: `${partnerColumnT("phone")}`,
      accessor: "contact",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${partnerColumnT("email")}`,
      accessor: "email",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${partnerColumnT("location")}`,
      accessor: "state",
      Cell: ({ row }) =>
        row?.original?.city + ", " + row?.original?.state || "--",
    },
    {
      Header: `${partnerColumnT("action")}`,
      accessor: "action",
      Cell: ({ row }) => (
        <ActionMenu>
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
          </div>
          {/* )} */}
        </ActionMenu>
      ),
    },
  ];

  const handlePageSizeChange = (newSize) => setPageSize(newSize);

  // Handler for page index change
  const handlePageChange = (newPageIndex) => setPageIndex(newPageIndex + 1);

  const handleNewPartner = () => router.push(adminRoutes.addPartner);

  return (
    <div className="h-screen bg-gray-100 p-3 sm:p-6">
      <div className="bg-white flex justify-between items-center mb-6 p-2 sm:p-7 rounded-[10px]">
        <h1 className="text-xl font-bold text-black">{t("heading")}</h1>
        <div>
          <button
            className="bg-primary text-white flex items-center justify-center gap-1 px-4 py-[10px] font-semibold whitespace-nowrap w-full text-sm text-white rounded-md hover:bg-darkGreen"
            onClick={handleNewPartner}
          >
            <Image
              alt="FashyBase"
              title="FashyBase"
              width="13"
              height="13"
              class="w-[13px]"
              src="/images/plus.svg"
            />{" "}
            {t("addNewpartnerButtonText")}
          </button>
        </div>
      </div>
      <div className="bg-white rounded-[10px] p-4">
        {isClient && (
          <div className="flex gap-4 items-center bg-white mb-4 text-black justify-between">
            <select
              value={selectedFilter}
              onChange={(e) => {
                setSelectedFilter(e.target.value);
                setPageIndex(1);
              }}
              className="text-ms px-3 py-2 bg-[#F7F9FB] py-1 rounded h-10 focus:outline-none cursor-pointer"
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
                placeholder={t("searchPartnersText")}
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  updateSearchTerm(e.target.value);
                  setPageIndex(1);
                }}
                className="w-full text-base	pr-3 py-1 border-none focus:outline-none bg-[#F7F9FB] text-[#6C7074]"
              />
            </div>
          </div>
        )}
        <TableComponent
          columns={columns}
          data={data}
          searchTerm={searchTerm}
          pageSize={pageSize}
          showPagination={true}
          onPageSizeChange={handlePageSizeChange}
          onPageChange={handlePageChange}
          totalRecords={totalRecords}
          loading={loading}
        />
      </div>
      <Modal show={!!partnerId} onClose={() => setPartnerId(null)}>
        <ConfirmDeleteModal
          onClose={() => setPartnerId(null)}
          onConfirm={handleDelete}
          message="partner"
        />
      </Modal>
    </div>
  );
}
