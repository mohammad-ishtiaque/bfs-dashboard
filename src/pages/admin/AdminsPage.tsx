import { type FC, useState } from "react";
import { Typography, type TableProps, Space, Tag, Form } from "antd";
import {
  PlusOutlined,
  StopOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";
import AppButton from "../../components/shared/AppButton";
import AppTable from "../../components/shared/AppTable";
import AppPopconfirm from "../../components/shared/AppPopconfirm";
import AppCard from "../../components/shared/AppCard";
import AppModal from "../../components/shared/AppModal";
import AppInput from "../../components/shared/AppInput";
import toast from "../../utils/toast";
import {
  useGetAdminsQuery,
  useCreateAdminMutation,
  useToggleAdminStatusMutation,
} from "../../RTK/admin/adminApi";

const { Title } = Typography;

interface Admin {
  _id: string;
  name: string;
  email: string;
  phone: string;
  createdAt: string;
  status: "ACTIVE" | "BLOCKED";
  role: string;
}

const AdminPage: FC = () => {
  const [page, setPage] = useState(1);
  const {
    data: adminsData,
    isLoading,
    isFetching,
  } = useGetAdminsQuery({ page, limit: 10 });
  const [createAdmin, { isLoading: isCreating }] = useCreateAdminMutation();
  const [toggleStatus] = useToggleAdminStatusMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  const admins: Admin[] = adminsData?.data || [];
  const totalRecords = adminsData?.total || 0;

  const handleBlockToggle = async (id: string, currentStatus: string) => {
    try {
      await toggleStatus(id).unwrap();
      const action = currentStatus === "ACTIVE" ? "blocked" : "unblocked";
      toast.success(`Admin ${action} successfully.`);
    } catch (error) {
      toast.error("Failed to change status.");
      console.error("Status change error", error);
    }
  };

  const handleAdd = async () => {
    try {
      const values = await form.validateFields();
      await createAdmin(values).unwrap();
      toast.success("Admin created successfully.");
      setIsModalOpen(false);
      form.resetFields();
    } catch (error: any) {
      // Check if it's a validation error (no error.data) or a backend error
      if (error.errorFields) {
        return; // Ant design validation failed
      }
      toast.error(error?.data?.message || "Failed to create admin.");
      console.error("Validation/Create failed:", error);
    }
  };

  const columns: TableProps<Admin>["columns"] = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
      render: (phone) => phone || "N/A",
    },
    {
      title: "Date",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date) => new Date(date).toLocaleDateString(),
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
        <Space>
          <AppPopconfirm
            title={`Are you sure to ${record.status === "ACTIVE" ? "block" : "unblock"} this admin?`}
            onConfirm={() => handleBlockToggle(record._id, record.status)}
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
            >
              {record.status === "ACTIVE" ? "Block" : "Unblock"}
            </AppButton>
          </AppPopconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="">
      <div className="flex justify-between items-center py-4">
        <Title level={2} className="m-0! font-bold">
          Admin Management
        </Title>
        <AppButton
          variant="primary"
          icon={<PlusOutlined />}
          onClick={() => setIsModalOpen(true)}
        >
          Add Admin
        </AppButton>
      </div>

      <AppCard className="min-h-[calc(100vh-190px)]">
        <AppTable
          loading={isLoading || isFetching}
          columns={columns}
          dataSource={admins}
          rowKey="_id"
          pagination={{
            current: page,
            pageSize: 10,
            total: totalRecords,
            onChange: (page) => setPage(page),
          }}
        />
      </AppCard>

      <AppModal
        title="Add New Admin"
        open={isModalOpen}
        onOk={handleAdd}
        confirmLoading={isCreating}
        onCancel={() => {
          setIsModalOpen(false);
          form.resetFields();
        }}
        okText="Add Admin"
      >
        <Form form={form} layout="vertical" name="add_admin_form">
          <Form.Item
            name="name"
            label="Full Name"
            rules={[{ required: true, message: "Please enter full name" }]}
          >
            <AppInput placeholder="Enter full name" />
          </Form.Item>
          <Form.Item
            name="email"
            label="Email Address"
            rules={[
              { required: true, message: "Please enter email address" },
              { type: "email", message: "Please enter a valid email" },
            ]}
          >
            <AppInput placeholder="Enter email address" />
          </Form.Item>
          <Form.Item
            name="phone"
            label="Phone Number"
            rules={[{ required: true, message: "Please enter phone number" }]}
          >
            <AppInput placeholder="Enter phone number" />
          </Form.Item>
          <Form.Item
            name="password"
            label="Password"
            rules={[
              { required: true, message: "Please enter password" },
              { min: 6, message: "Password must be at least 6 characters" },
            ]}
          >
            <AppInput.Password
              placeholder="Enter password"
              className="rounded-lg border-gray-200 hover:border-[#17C5B5]! focus:border-[#17C5B5]! focus:shadow-none py-2 px-3"
            />
          </Form.Item>
        </Form>
      </AppModal>
    </div>
  );
};

export default AdminPage;
