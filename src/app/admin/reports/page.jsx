import ReportsTable from "../../../components/admin/ReportsTable";

const exampleData = [
  {
    report: "Monthly Report",
    date: "2024-11-01",
    specimenId: "SP12345",
    customerId: "CU67890",
    actions: <button>View</button>, // or any other JSX element for actions
  },
  {
    report: "Quarterly Report",
    date: "2024-10-15",
    specimenId: "SP12346",
    customerId: "CU67891",
    actions: <button>View</button>,
  },
  {
    report: "Annual Report",
    date: "2024-09-30",
    specimenId: "SP12347",
    customerId: "CU67892",
    actions: <button>View</button>,
  },
  {
    report: "Monthly Report",
    date: "2024-11-01",
    specimenId: "SP12345",
    customerId: "CU67890",
    actions: <button>View</button>, // or any other JSX element for actions
  },
  {
    report: "Quarterly Report",
    date: "2024-10-15",
    specimenId: "SP12346",
    customerId: "CU67891",
    actions: <button>View</button>,
  },
  {
    report: "Annual Report",
    date: "2024-09-30",
    specimenId: "SP12347",
    customerId: "CU67892",
    actions: <button>View</button>,
  },
  // Add more report objects as needed
];

async function fetchReportsData() {
  // Fetch data from your API or database on the server side
  const res = await fetch("https://your-api-endpoint.com/reports");
  const data = await res.json();
  return data;
}

export default async function ReportsPage() {
  // const data = await fetchReportsData();
  const data = exampleData;
  const columns = [
    { Header: "Reports", accessor: "report" },
    { Header: "Date", accessor: "date" },
    { Header: "Specimen ID", accessor: "specimenId" },
    { Header: "Customer/Flahy ID", accessor: "customerId" },
    { Header: "Actions", accessor: "actions" },
  ];

  return (
    <div className='flex'>
      <main className='flex-1 p-6'>
        <div className='flex justify-between my-4 bg-gray-200 p-4'>
          <p className='text-2xl'>All Patients Report</p>
          <button className='bg-black text-white py-1 px-4 text-sm'>
            +Upload New Report
          </button>
        </div>
        <ReportsTable
          columns={columns}
          data={data}
        />
      </main>
    </div>
  );
}
