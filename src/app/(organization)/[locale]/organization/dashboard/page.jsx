"use client";
import { useEffect, useState } from "react";
import TableComponent from "@/utils/Table";
import fetchWrapper from "@/api/fetchWrapper";
import { formatDateToDDMMYYYY } from "@/utils/functions/dateFormat";
import { toast } from "react-toastify";
import { labDashboard } from "@/actions/userLogin/checkLoginType";

const latestReadyReportsColumns = [
  {
    Header: "Phone Number",
    accessor: "phone",
    Cell: ({ value }) => value || "--",
  },
  {
    Header: "Source ID",
    accessor: "id",
    Cell: ({ value }) => value || "--",
  },
  {
    Header: "Name",
    accessor: "fileName",
    Cell: ({ value }) => value || "--",
  },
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
const pendingReportsColumns = [
  {
    Header: "Phone Number",
    accessor: "phone",
    Cell: ({ value }) => value || "--",
  },
  {
    Header: "Source ID",
    accessor: "id",
    Cell: ({ value }) => value || "--",
  },
  {
    Header: "Name",
    accessor: "fileName",
    Cell: ({ value }) => value || "--",
  },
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

export default function DashboardPage() {
  const [readyReportsData, setReadyReportsData] = useState([]);
  const [pendingReportsData, setPendingReportsData] = useState([]);
  const [dashboardData, setDashboardData] = useState({
    todaySample: 0,
    totalReports: 0,
    totalPatients: 0,
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await labDashboard();
      setDashboardData(response);
      setReadyReportsData(response?.latestReports || []);
      setPendingReportsData(response?.latestSample || []);
    } catch (error) {
      console.log(error?.errors?.[0]?.message || "An error occurred");
    }
  };
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-4 mx-auto">
        {/* Counters Section */}
        <div className="mb-8 p-4 bg-white rounded-lg shadow-lg">
          <h2 className="mb-6 text-lg font-semibold text-[#1B2C3F]">
            Dashboard
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="p-4 bg-purple-100 rounded-lg text-center">
              <p className="text-4xl font-bold text-purple-700">
                {dashboardData?.todaySample}
              </p>
              <p className="text-gray-600">Orders Added Today</p>
            </div>
            <div className="p-4 bg-yellow-100 rounded-lg text-center">
              <p className="text-4xl font-bold text-yellow-700">
                {dashboardData?.totalReports}
              </p>
              <p className="text-gray-600">Flahy Recovery Reports</p>
            </div>
            <div className="p-4 bg-green-100 rounded-lg text-center">
              <p className="text-4xl font-bold text-green-700">
                {dashboardData?.totalPatients}
              </p>
              <p className="text-gray-600">Patients</p>
            </div>
            <div className="p-4 bg-yellow-200 rounded-lg text-center">
              <p className="text-4xl font-bold text-yellow-800">----</p>
              <p className="text-gray-600">Placeholder</p>
            </div>
          </div>
        </div>

        {/* Latest Ready Reports Section */}
        <div className="mb-8 p-4 bg-white rounded-lg shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-[#1B2C3F]">
              Latest Ready Reports
            </h2>
            <input
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <TableComponent
            columns={latestReadyReportsColumns}
            data={readyReportsData}
            searchTerm={searchTerm}
            loading={loading}
          />
        </div>

        {/* Pending Reports Section */}
        <div className="p-4 bg-white rounded-lg shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Pending Reports</h2>
            <input
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <TableComponent
            columns={pendingReportsColumns}
            data={pendingReportsData}
            searchTerm={searchTerm}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
}
