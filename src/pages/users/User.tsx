import { type FC, useState, useEffect } from "react";
import { Typography, type TableProps, Tag, Input } from "antd";
import {
  StopOutlined,
  CheckCircleOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import AppButton from "../../components/shared/AppButton";
import AppTable from "../../components/shared/AppTable";
import AppCard from "../../components/shared/AppCard";
import AppPopconfirm from "../../components/shared/AppPopconfirm";
import toast from "../../utils/toast";
import {
  useGetUsersQuery,
  useToggleUserStatusMutation,
} from "../../RTK/user/userApi";

const { Title } = Typography;

interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  createdAt: string;
  status: "ACTIVE" | "BLOCKED";
}

const UserManagement: FC = () => {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setPage(1);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const {
    data: usersData,
    isLoading,
    isFetching,
  } = useGetUsersQuery({
    page,
    limit: 10,
    search: debouncedSearch,
  });
  const [toggleStatus] = useToggleUserStatusMutation();

  const users: User[] = usersData?.data || [];
  const totalRecords = usersData?.meta?.total || 0;

  const handleBlockToggle = async (id: string, currentStatus: string) => {
    try {
      await toggleStatus(id).unwrap();
      const action = currentStatus === "ACTIVE" ? "blocked" : "unblocked";
      toast.success(`User ${action} successfully.`);
    } catch (error) {
      toast.error("Failed to change status.");
      console.error("Status toggle error:", error);
    }
  };

  const columns: TableProps<User>["columns"] = [
    {
      title: "User Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Email Address",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
      render: (phone: string | undefined) => phone || "N/A",
    },
    {
      title: "Added Date",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date: string) =>
        new Date(date).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag
          color={status === "ACTIVE" ? "success" : "error"}
          className="capitalize"
        >
          {status?.toLowerCase()}
        </Tag>
      ),
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <AppPopconfirm
          title={`Are you sure to ${record.status === "ACTIVE" ? "block" : "unblock"} this user?`}
          onConfirm={() => handleBlockToggle(record._id, record.status)}
          onPopupClick={(e) => e.stopPropagation()}
        >
          <AppButton
            variant={record.status === "ACTIVE" ? "outlineRed" : "outline"}
            icon={
              record.status === "ACTIVE" ? (
                <StopOutlined />
              ) : (
                <CheckCircleOutlined />
              )
            }
            className={
              record.status === "ACTIVE"
                ? "w-24"
                : "!border-green-500! !text-green-500! hover:!bg-green-50! w-24"
            }
            onClick={(e) => e.stopPropagation()}
          >
            {record.status === "ACTIVE" ? "Block" : "Unblock"}
          </AppButton>
        </AppPopconfirm>
      ),
    },
  ];

  return (
    <div className="">
      <div className="flex justify-between items-center py-4">
        <Title level={2} className="m-0! font-bold">
          User Management
        </Title>
        <Input
          placeholder="Search by name or email"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-60! h-10! px-4 rounded-xl shadow-xs"
          prefix={<SearchOutlined className="text-gray-400" />}
        />
      </div>

      <AppCard className="min-h-[calc(100vh-190px)]">
        <AppTable
          loading={isLoading || isFetching}
          columns={columns}
          dataSource={users}
          rowKey="_id"
          pagination={{
            current: page,
            pageSize: 10,
            total: totalRecords,
            onChange: (page) => setPage(page),
          }}
        />
      </AppCard>
    </div>
  );
};

export default UserManagement;
