"use client";
import React, { useEffect, useState } from "react";
import TableComponent from "@/utils/Table";
import fetchWrapper from "@/api/fetchWrapper";
import { formatDateToDDMMYYYY } from "@/utils/functions/dateFormat";

export default function FlahyRecoveryReports() {
  const [searchTerm, setSearchTerm] = useState("");
  const [reportList, setreportList] = useState([]);
  const columns = [
    { Header: "Reports", accessor: "fileName" },
    {
      Header: "Date",
      accessor: "createdAt",
      Cell: ({ value }) => formatDateToDDMMYYYY(value) || "--",
    },
    {
      Header: "Action",
      accessor: "action",
      Cell: () => (
        <a href="#" className="text-green-600">
          Download Report
        </a>
      ),
    },
  ];

  const data = Array(10).fill({
    report: "ReportID.pdf",
    date: "Jun24,2024",
    action: "⋮",
  });

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await fetchWrapper(`/api/report/report-list`);
      const { data, message, meta } = await response;
      setreportList(data);
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-lg font-semibold">FlahyRecovery Reports</h1>
      <div className="flex items-center mt-4 space-x-4">
        <select className="border p-2 rounded">
          <option>Current Week</option>
          {/* Add more filter options as needed */}
        </select>
        <input
          type="text"
          placeholder="Search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border p-2 rounded w-1/3"
        />
      </div>
      <div className="mt-4">
        <TableComponent
          columns={columns}
          data={reportList}
          searchTerm={searchTerm}
        />
      </div>
    </div>
  );
}
