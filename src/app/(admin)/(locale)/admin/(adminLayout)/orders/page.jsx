"use client";
import { useCallback, useEffect, useState } from "react";
import TableComponent from "@/utils/Table";
import fetchWrapper from "@/api/fetchWrapper";
import { toast } from "react-toastify";
import { adminApiRoutes } from "@/api/apiRoutes";

export default function OrdersList() {

    const [orders, setOrders] = useState([]);
    const [pageSize, setPageSize] = useState(10);
    const [pageIndex, setPageIndex] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);
    const [loading, setLoading] = useState(false);

    const fetchOrders = useCallback(async () => {
        setLoading(true);
        try {
            const response = await fetchWrapper(
                `${adminApiRoutes.orders}?page=${pageIndex}&limit=${pageSize}`
            );
            const data = await response;
            setOrders(data?.data ?? []);
            setTotalRecords(data?.total_count ?? 0);
        } catch (error) {
            toast.error(error || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }, [pageIndex, pageSize]);

    useEffect(() => {
        fetchOrders();
    }, [fetchOrders]);

    const columns = [
        {
            Header: "Order ID",
            accessor: "order_id",
            Cell: ({ value }) => value || "--",
        },
        {
            Header: "Product Name",
            accessor: "product_name",
            Cell: ({ value }) => value || "--",
        },
        {
            Header: "Name",
            accessor: "name",
            Cell: ({ value }) => value || "--",
        },
        {
            Header: "Phone",
            accessor: "contact",
            Cell: ({ value }) => value || "--",
        },
        {
            Header: "Email",
            accessor: "email",
            Cell: ({ value }) => value || "--",
        },
        {
            Header: "Address Line 1",
            accessor: "address.address_line_1",
            Cell: ({ row }) => row?.original?.address?.address_line_1 || "--",
        },
        {
            Header: "Address Line 2",
            accessor: "address.address_line_2",
            Cell: ({ row }) => row?.original?.address?.address_line_2 || "--",
        },
        {
            Header: "City",
            accessor: "address.city",
            Cell: ({ row }) => row?.original?.address?.city || "--",
        },
        {
            Header: "State",
            accessor: "address.state",
            Cell: ({ row }) => row?.original?.address?.state || "--",
        },
        {
            Header: "Country",
            accessor: "address.country",
            Cell: ({ row }) => row?.original?.address?.country || "--",
        },
        {
            Header: "Pincode",
            accessor: "address.pincode",
            Cell: ({ row }) => row?.original?.address?.pincode || "--",
        },

    ];

    const handlePageSizeChange = (newSize) => setPageSize(newSize);

    // Handler for page index change
    const handlePageChange = (newPageIndex) => setPageIndex(newPageIndex + 1);

    return (
        <div className="h-screen bg-[#EDEEF1] p-4">
            <div className="bg-white flex flex-wrap justify-between items-center mb-4 p-2 gap-2 sm:p-7 rounded-[10px]">
                <h1 className="text-xl font-bold text-black">All Orders</h1>
            </div>
            <div className="bg-white rounded-[10px] p-4">
                <TableComponent
                    columns={columns}
                    data={orders}
                    pageSize={pageSize}
                    showPagination={true}
                    onPageSizeChange={handlePageSizeChange}
                    onPageChange={handlePageChange}
                    totalRecords={totalRecords}
                    loading={loading}
                    pageSizeIndex={pageIndex}
                />
            </div>
        </div>
    );
}
