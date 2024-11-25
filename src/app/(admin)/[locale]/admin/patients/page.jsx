"use client";

import { useCallback, useEffect, useState } from "react";
import TableComponent from "@/utils/Table";
import PrimaryButton from "@/ui/buttons/PrimaryButton";
import fetchWrapper from "@/api/fetchWrapper";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { deleteMessage, weekData } from "@/utils/constants";
import ConfirmDeleteModal from "@/components/admin/ConfirmDeleteModal";
import Modal from "@/ui/modals/Modal";
import { toast } from "react-toastify";
import { formatDateToDDMMYYYY } from "@/utils/functions/dateFormat";
import Image from "next/image";

export default function PatientsList() {
  const t = useTranslations('AdminPatients')
  const columnsT = useTranslations('AdminPatients.AdminPatientsTableColumns')
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("");
  const [data, setData] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState("Current Week");
  const [isClient, setIsClient] = useState(false);
  const [popupVisible, setPopupVisible] = useState(null); // Popup visibility state
  const [pageSize, setPageSize] = useState(10);
  const [pageIndex, setPageIndex] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [patientId, setPatientId] = useState(null);

  // "AdminPatientsTableColumns": {
  //     "name": "Name",
  //     "joinedDate": "Joined Date",
  //     "customerFlahyID": "Customer/Flahy ID",
  //     "phone": "Phone No.",
  //     "dob": "DOB",
  //     "gender": "Gender",
  //     "reports": "Reports",
  //     "action": "Action"
  //   }

  useEffect(() => {
    setIsClient(true);
  }, []);
  const fetchPatients = useCallback(async () => {
    try {
      const response = await fetchWrapper(
        `/api/admin/all-patient?page=${pageIndex}&limit=${pageSize}`
      );
      const data = await response;
      setData(data?.data?.data.reverse())
      setTotalRecords(data?.data?.meta?.total)
    } catch (error) {
      console.error("Error during POST request:", error);
    }
  }, [pageIndex, pageSize])
  useEffect(() => {
    fetchPatients()
  }, [fetchPatients]);

  const handlePageSizeChange = (newSize) => setPageSize(newSize);

  // Handler for page index change
  const handlePageChange = (newPageIndex) => setPageIndex(newPageIndex + 1);

  
  const handleDelete = async () => {
    try {
      await fetchWrapper(`/api/user/${patientId}`, {
        method: "DELETE",
      });
      toast.success("Patient deleted successfully!");
      setPatientId(null);
      fetchPatients()
    } catch (error) {
      toast.error(error.message || "Failed to delete.");
    }
  };
  
  const columns = [
    {
      Header: `${columnsT('name')}`,
      accessor: "first_name",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${columnsT('joinedDate')}`      ,
      accessor: "created_at",
      Cell: ({ value }) => value ? formatDateToDDMMYYYY(value) : "--",
    },
    {
      Header:   `${columnsT('customerFlahyID')}`    ,
      accessor: "flahybase_id",
      Cell: ({ value }) => value || "--",
    },
    {
      Header:  `${columnsT('phone')}` ,
      accessor: "contact",
      Cell: ({ value }) => value || "--",
    },
    {
      Header: `${columnsT('action')}`,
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
            <div className="absolute right-0 mt-2 w-32 bg-white border shadow rounded">
              <button onClick={() => setPatientId(row.original.id)} className="block w-full px-4 py-2 text-left text-red-600 hover:bg-gray-100">
                Delete
              </button>
            </div>
          )}
        </div>
      ),
    },
  ];

  // Filtered data based on search term
  const filteredData = data && (data).filter((item) =>
    item?.first_name?.toLowerCase()?.includes(searchTerm.toLowerCase())
  );

  const handleNewPatient = () => router.push("/admin/patients/addPatient");

  return (
    <div className='h-screen bg-gray-100 p-6'>
      <div className='bg-white flex justify-between items-center mb-6 shadow-md p-8 rounded-[10px]'>
        <h1 className='text-xl font-bold text-black'>{t('heading')}</h1>
        <div>
          <PrimaryButton onClick={handleNewPatient}>+ {t('addPatient')}</PrimaryButton>
        </div>
      </div>
      <div className="bg-white rounded-[12px] p-4">
        {isClient && (
          <div className='flex justify-between items-center bg-white mb-2 text-black'>
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className='border rounded px-3 py-2'>
              {weekData.map((item) => {
                return <option key={item} value={item}>{item}</option>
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
               type='text'
               placeholder={t('searchPatientText')}
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-sm pr-3 py-2 border-none focus:outline-none bg-[#F7F9FB] text-[#6C7074]"
            />
          </div>
            {/* <input
              type='text'
              placeholder={t('searchPatientText')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className='border rounded px-3 py-2'
            /> */}
          </div>
        )}

        <div className='bg-white rounded p-2'>
          <TableComponent
            columns={columns}
            data={filteredData}
            searchTerm={searchTerm}
            pageSize={pageSize}
            onPageSizeChange={handlePageSizeChange}
            onPageChange={handlePageChange}
            showPagination={true}
            totalRecords={totalRecords}
          />
        </div>
      </div>
      <Modal
        show={!!patientId}
        onClose={() => setPatientId(null)}
      >
        <ConfirmDeleteModal
          onClose={() => setPatientId(null)}
          onConfirm={handleDelete}
          message="patient"
        />
      </Modal>
    </div>
  );
}
