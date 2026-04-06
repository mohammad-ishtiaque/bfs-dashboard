import { type FC, useState } from "react";
import { Typography, type TableProps, Tooltip, Tag } from "antd";
import { EyeOutlined } from "@ant-design/icons";
import AppButton from "../../../components/shared/AppButton";
import AppTable from "../../../components/shared/AppTable";
import AppCard from "../../../components/shared/AppCard";
import MessageDetailsModal from "./MessageDetailsModal";
import { useGetSupportQuery } from "../../../RTK/setting/support/supportApi";

const { Title } = Typography;

export interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  message: string;
  status: "PENDING" | "RESOLVED";
  createdAt: string;
  adminResponse?: string;
  userId: {
    _id: string;
    name: string;
    email: string;
    role: string;
  };
}

const Contact: FC = () => {
  const { data, isLoading } = useGetSupportQuery(undefined);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(
    null,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const messages: ContactMessage[] = data?.data ?? [];

  const handleView = (message: ContactMessage) => {
    setSelectedMessage(message);
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setSelectedMessage(null);
  };

  const columns: TableProps<ContactMessage>["columns"] = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      width: "15%",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      width: "20%",
    },
    {
      title: "Message",
      dataIndex: "message",
      key: "message",
      ellipsis: { showTitle: false },
      render: (message) => (
        <Tooltip placement="topLeft" title={message}>
          {message}
        </Tooltip>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: "12%",
      render: (status: string) => (
        <Tag color={status === "RESOLVED" ? "green" : "orange"}>{status}</Tag>
      ),
    },
    {
      title: "Date",
      dataIndex: "createdAt",
      key: "createdAt",
      width: "15%",
      render: (date) => new Date(date).toLocaleDateString(),
    },
    {
      title: "Action",
      key: "action",
      width: "10%",
      render: (_, record) => (
        <AppButton
          variant="primary"
          icon={<EyeOutlined />}
          onClick={() => handleView(record)}
        >
          View
        </AppButton>
      ),
    },
  ];

  return (
    <div className="">
      <div className="flex justify-between items-center py-4">
        <Title level={2} className="m-0! font-bold">
          Contact &amp; Support
        </Title>
      </div>

      <AppCard className="min-h-[calc(100vh-190px)]">
        <AppTable
          columns={columns}
          dataSource={messages}
          rowKey="_id"
          loading={isLoading}
          pagination={{ pageSize: 10 }}
        />
      </AppCard>

      <MessageDetailsModal
        open={isModalOpen}
        onClose={handleClose}
        message={selectedMessage}
      />
    </div>
  );
};

export default Contact;
