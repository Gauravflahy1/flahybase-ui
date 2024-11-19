"use client";

import fetchWrapper from "@/api/fetchWrapper";
import TableComponent from "@/utils/Table";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

export default function Dashboard() {
  const [searchSpecimens, setSearchSpecimens] = useState("");
  const [searchReports, setSearchReports] = useState("");
  const [data, setData] = useState([]);
  const t = useTranslations('AdminDashboard')

  useEffect(()=>{
    fetchAdminDashboard()
  }, [])

  const fetchAdminDashboard = async () => {
    try {
      const response = await fetchWrapper(
        `/api/admin/dashboard`
      );
      const data = await response.json();
      setData(data)
    } catch (error) {
      console.error("Error during POST request:", error);
    }
  };

  const specimenColumns = [
    { Header: "Name", accessor: "name" },
    { Header: "Phone Number", accessor: "phone" },
    { Header: "Date", accessor: "date" },
    { Header: "Specimen ID", accessor: "specimenId" },
    { Header: "Customer/Flahy ID", accessor: "customerId" },
    { Header: "", accessor: "action" },
  ];

  // const specimenData = Array(5).fill({
  //   name: "John Doe",
  //   phone: "+ xx xxxx 88",
  //   date: "Jun 24, 2024",
  //   specimenId: "Slsdp250",
  //   customerId: "Fri3456",
  //   action: <button className='text-green-600'>+ Upload Report</button>,
  // });

  const reportColumns = [
    { Header: "Reports", accessor: "report" },
    { Header: "Date", accessor: "date" },
    { Header: "Specimen ID", accessor: "specimenId" },
    { Header: "Customer/Flahy ID", accessor: "customerId" },
    { Header: "Action", accessor: "action" },
  ];

      {/* Latest Uploaded Test Reports Section */}
  const reportData = Array(5).fill({
    report: "ReportID.Pdf",
    date: "Jun 24, 2024",
    specimenId: "Slsdp250",
    customerId: "Sun1425",
    action: (
      <button className='text-blue-600'>
        <svg
          xmlns='http://www.w3.org/2000/svg'
          fill='none'
          viewBox='0 0 24 24'
          strokeWidth='2'
          stroke='currentColor'
          className='w-5 h-5'>
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            d='M6 10h12M6 14h12'
          />
        </svg>
      </button>
    ),
  });

  return (
    <div className='h-screen bg-gray-100 p-4 space-y-8'>
      {/* Stats Section */}
      <div className='h-[118px] grid grid-cols-4 gap-4'>  
        {[
          { title: `${t('patientsTitle')}`, value: `${data?.totalPatients ?? 0}`, color: "text-green-600" },
          {
            title: `${t('reportsTitle')}`,
            value: `${data?.totalReports ?? 0}`,
            color: "text-yellow-600",
          },
          {
            title: `${t('partnersTitle')}`,
            value: `${data?.totalPartners ?? 0}`,
            color: "text-blue-600",
          },
          {
            title: `${t('specimenTodayTitle')}`,
            value: `${data?.todaySample ?? 0}`,
            color: "text-purple-600",
          },
        ].map((item) => (
          <div
            key={item.title}
            className='flex flex-col gap-2 justify-center bg-white p-4 rounded-[10px] shadow-md'>
            <h3 className={`text-2xl font-bold ${item.color}`}>{item.value}</h3>
            <p className='text-[#454F5F] font-medium'>{item.title}</p>
          </div>
        ))}
      </div>

      {/* Latest Specimens Section */}
      <div className='rounded-lg border bg-white rounded shadow-md p-4'>
        <div className='flex justify-between items-center mb-4'>
          <h2 className='text-lg font-bold text-black font-semibold'>{t('specimensTableheading')}</h2>
          <input
            type='text'
            placeholder={t('searchText')}
            value={searchSpecimens}
            onChange={(e) => setSearchSpecimens(e.target.value)}
            className='border rounded px-3 py-1'
          />
        </div>
        <TableComponent
          columns={specimenColumns}
          data={data?.latestSample ?? []}
          searchTerm={searchSpecimens}
          pageSize={10}
          showPagination={false}
        />
      </div>
      
      <div className='rounded-lg border bg-white rounded shadow-md p-4'>
        <div className='flex justify-between items-center mb-4'>
          <h2 className='text-lg font-bold text-black font-semibold'>{t('reportsTableHeading')}</h2>
          <input
            type='text'
            placeholder={t('searchText')}
            value={searchReports}
            onChange={(e) => setSearchReports(e.target.value)}
            className='border rounded px-3 py-1'
          />
        </div>
        <TableComponent
          columns={reportColumns}
          data={data?.latestReports ?? []}
          searchTerm={searchReports}
          pageSize={4}
          showPagination={false}
        />
      </div>
    </div>
  );
}
