import { type FC, useState, useMemo } from "react";
import { Typography, type TableProps, Space, Tag, Image, Divider } from "antd";
import { EyeOutlined, DeleteOutlined } from "@ant-design/icons";
import { GiBoatEngine, GiSpeedBoat, GiSailboat } from "react-icons/gi";
import {
  TbRulerMeasure,
  TbCalendarEvent,
  TbClock24,
  TbCategory,
} from "react-icons/tb";
import { MdOutlineElectricBolt } from "react-icons/md";
import AppButton from "../../components/shared/AppButton";
import AppTable from "../../components/shared/AppTable";
import AppCard from "../../components/shared/AppCard";
import AppModal from "../../components/shared/AppModal";
import { AppPopconfirm } from "../../components/shared";
import toast from "../../utils/toast";
import {
  useGetReportsQuery,
  useGetReportByIdQuery,
  useResolveReportMutation,
  useDeleteReportMutation,
} from "../../RTK/report/reportApi";

const { Title, Text } = Typography;

interface Report {
  id: string;
  reporterId: string;
  reportedBy: string;
  reportType: "POST" | "USER";
  targetId: string;
  postedBy: string;
  note: string;
  image: string;
  reportedDate: string;
  status: "Pending" | "Resolved" | string;
  createdAt: string;
  updatedAt: string;

  // Properties for the UI design to compile before separate integration
  reportId?: string;
  email?: string;
  postTitle?: string;
  price?: string;
  media?: string[];
  location?: string;
  postDate?: string;
  engine?: string;
  totalPower?: string;
  length?: string;
  year?: string;
  engineHours?: string;
  class?: string;
  model?: string;
  capacity?: string;
  description?: string;
}

const overviewItems = [
  { key: "engine", label: "Engine", icon: <GiBoatEngine size={24} /> },
  {
    key: "totalPower",
    label: "Total Power",
    icon: <MdOutlineElectricBolt size={24} />,
  },
  { key: "length", label: "Length", icon: <TbRulerMeasure size={24} /> },
  { key: "year", label: "Year", icon: <TbCalendarEvent size={24} /> },
  {
    key: "engineHours",
    label: "Engine(S) Hours",
    icon: <TbClock24 size={24} />,
  },
  { key: "class", label: "Class", icon: <GiSailboat size={24} /> },
  { key: "model", label: "Model", icon: <GiSpeedBoat size={24} /> },
  { key: "capacity", label: "Capacity", icon: <TbCategory size={24} /> },
];

interface ReportsProps {
  limit?: number;
}

const Reports: FC<ReportsProps> = ({ limit }) => {
  const [page, setPage] = useState(1);
  const {
    data: reportsResponse,
    isLoading: isReportsLoading,
    isFetching,
  } = useGetReportsQuery({ page, limit: limit || 10 });

  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch individual full details upon opening modal
  const { data: detailsResponse, isLoading: isDetailsLoading } =
    useGetReportByIdQuery(selectedReportId as string, {
      skip: !selectedReportId,
    });

  const [resolveReport] = useResolveReportMutation();
  const [deleteReport] = useDeleteReportMutation();

  const reports = reportsResponse?.data || [];
  const totalRecords =
    reportsResponse?.total || reportsResponse?.meta?.total || 0;

  const handleView = (id: string) => {
    setSelectedReportId(id);
    setIsModalOpen(true);
  };

  const handleResolve = async (id: string, currentStatus: string) => {
    if (currentStatus?.toLowerCase() === "resolved") {
      toast.success("Report is already resolved.");
      return;
    }
    try {
      await resolveReport({ id, body: { status: "resolved" } }).unwrap();
      toast.success("Report successfully resolved!");
      setIsModalOpen(false);
      setSelectedReportId(null);
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to resolve report");
      console.error("Resolve error:", error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteReport(id).unwrap();
      toast.success("Report correctly deleted!");
      setIsModalOpen(false);
      setSelectedReportId(null);
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to delete report");
      console.error("Delete error:", error);
    }
  };

  const columns: TableProps<any>["columns"] = [
    {
      title: "Reported By",
      dataIndex: "reportedBy",
      key: "reportedBy",
    },
    {
      title: "Report Type",
      dataIndex: "reportType",
      key: "reportType",
      render: (text: string) => <Text>{text}</Text>,
    },
    {
      title: "Posted By",
      dataIndex: "postedBy",
      key: "postedBy",
    },
    {
      title: "Note",
      dataIndex: "note",
      key: "note",
      ellipsis: true,
    },
    {
      title: "Reported Date",
      dataIndex: "reportedDate",
      key: "reportedDate",
      render: (date: string) => {
        if (!date) return "N/A";
        const dateObj = new Date(date);
        return (
          <span>
            {dateObj.toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </span>
        );
      },
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Tag color={status?.toLowerCase() === "pending" ? "error" : "success"}>
          {status}
        </Tag>
      ),
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space>
          <AppButton
            variant="outline"
            icon={<EyeOutlined />}
            onClick={() => handleView(record.id || record._id)}
          >
            View
          </AppButton>
        </Space>
      ),
    },
  ];

  const detailedReportMap = useMemo(() => {
    if (!detailsResponse?.data) return null;
    const details = detailsResponse.data;

    const mappedReport: Report = {
      id: details._id,
      reporterId: details.reporterId?._id || "",
      reportedBy: details.reporterId?.name || "N/A",
      reportType:
        details.targetType?.toUpperCase() === "POST" ? "POST" : "USER",
      targetId: details.targetId,
      postedBy:
        details.targetDetails?.userName ||
        details.targetDetails?.user?.name ||
        details.targetDetails?.name ||
        "N/A",
      note: details.note,
      image: details.image,
      reportedDate: details.createdAt,
      status: details.status,
      createdAt: details.createdAt,
      updatedAt: details.updatedAt,

      // UI mapping
      reportId: details._id,
      email:
        details.targetDetails?.email ||
        details.targetDetails?.user?.email ||
        "N/A",
      postTitle:
        details.targetDetails?.title || details.targetDetails?.displayTitle,
      price: details.targetDetails?.price?.toString(),
      media: details.targetDetails?.media?.map((m: any) => m.url) || [
        details.image,
      ],
      location: details.targetDetails?.location,
      postDate: details.targetDetails?.createdAt,

      // Overview mapping safely
      engine:
        details.targetDetails?.boatAdditional?.engineModel ||
        details.targetDetails?.boatEngine?.engines?.[0]?.engineMake ||
        details.targetDetails?.boatEngine?.engines?.[0]?.engineType ||
        "N/A",
      totalPower:
        details.targetDetails?.boatEngine?.engines?.[0]?.horsePower?.toString() ||
        "N/A",
      length: details.targetDetails?.boatInfo?.length
        ? `${details.targetDetails.boatInfo.length} ft`
        : "N/A",
      year: details.targetDetails?.boatInfo?.year?.toString() || "N/A",
      engineHours:
        details.targetDetails?.boatEngine?.engines?.[0]?.engineHours?.toString() ||
        "N/A",
      class: details.targetDetails?.boatInfo?.category || "N/A",
      model: details.targetDetails?.boatInfo?.model || "N/A",
      capacity:
        details.targetDetails?.boatInfo?.peopleCapacity?.toString() || "N/A",
      description:
        details.targetDetails?.boatInfo?.description ||
        details.targetDetails?.caption,
    };
    return mappedReport;
  }, [detailsResponse]);

  /* ── POST-type modal content ── */
  const renderPostModal = (report: Report) => (
    <div>
      {/* Image Gallery */}
      <div
        className="flex gap-3 overflow-x-auto pb-4 my-4"
        style={{ scrollbarWidth: "thin" }}
      >
        {(report.media && report.media.length > 0
          ? report.media
          : [report.image]
        ).map((img, index) =>
          img ? (
            <div key={index} className="shrink-0">
              <Image
                src={img}
                alt={`${report.postTitle || "Post Content"} - ${index + 1}`}
                width={120}
                height={100}
                className="rounded-xl! object-cover"
                style={{ borderRadius: "12px" }}
              />
            </div>
          ) : null,
        )}
      </div>

      {/* Title, Price & Location */}
      <div className="flex items-start justify-between mb-5">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 m-0 mb-1">
            {report.postTitle || "Post Title Unavailable"}
          </h2>
          <p className="text-[#09BDC1] font-bold text-base m-0">
            $ {report.price || "0.00"}
          </p>
        </div>
        <Tag className="rounded-full! px-4! py-1! text-sm! border-gray-300! text-gray-700! bg-white!">
          {report.location || "Location Unknown"}
        </Tag>
      </div>

      {/* Overview + Description side by side */}
      <div className="flex gap-8 mb-6">
        {/* Overview */}
        <div className="flex-1">
          <h3 className="text-base font-semibold text-gray-900 mb-4">
            Overview
          </h3>
          <div className="grid grid-cols-2 gap-y-5 gap-x-4">
            {overviewItems.map((item) => (
              <div key={item.key} className="flex items-start gap-3">
                <div className="text-[#09BDC1] mt-0.5 shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-[#09BDC1] text-sm font-medium m-0 leading-tight">
                    {item.label}
                  </p>
                  <p className="text-gray-800 text-sm font-semibold m-0 mt-0.5">
                    {(report[item.key as keyof Report] as string) || "N/A"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="flex-1">
          <h3 className="text-base font-semibold text-gray-900 mb-3">
            Description
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed m-0 whitespace-pre-wrap">
            {report.description || "No description provided."}
          </p>
        </div>
      </div>

      <Divider />

      {/* Report Info Row */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div>
          <Text type="secondary" className="text-xs block mb-1">
            Reported By
          </Text>
          <Text strong>{report.reportedBy}</Text>
        </div>
        <div>
          <Text type="secondary" className="text-xs block mb-1">
            Report ID
          </Text>
          <Text strong className="break-all">
            {report.reportId || report.targetId}
          </Text>
        </div>
        <div>
          <Text type="secondary" className="text-xs block mb-1">
            Posted By
          </Text>
          <Text strong>{report.postedBy}</Text>
        </div>
        <div>
          <Text type="secondary" className="text-xs block mb-1">
            Email
          </Text>
          <Text strong>{report.email || "N/A"}</Text>
        </div>
      </div>

      {/* Note */}
      <div className="mb-6 bg-gray-50 border border-gray-100 rounded-lg p-3">
        <Text type="secondary" className="text-xs block font-bold mb-1">
          Complaint / Note
        </Text>
        <p className="text-gray-700 text-sm leading-relaxed m-0 whitespace-pre-wrap">
          {report.note}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3">
        <AppPopconfirm
          title="Are you sure to delete this report?"
          description="This action cannot be undone."
          onConfirm={() => handleDelete(report.id)}
        >
          <AppButton variant="outlineRed" className="w-20 h-10">
            <DeleteOutlined className="text-red-500 text-lg" />
          </AppButton>
        </AppPopconfirm>
        {report.status?.toLowerCase() === "pending" && (
          <AppPopconfirm
            title="Are you sure to resolve this report?"
            description="This officially closes the issue against the user profile / post target."
            onConfirm={() => handleResolve(report.id, report.status)}
          >
            <AppButton variant="outline" className="w-28 h-10">
              Resolve
            </AppButton>
          </AppPopconfirm>
        )}
      </div>
    </div>
  );

  /* ── USER-type modal content ── */
  const renderUserModal = (report: Report) => (
    <div>
      {/* Report Info Row */}
      <div className="grid grid-cols-4 gap-4 mb-8 mt-2">
        <div>
          <Text type="secondary" className="text-xs block mb-1">
            Reported By
          </Text>
          <Text strong>{report.reportedBy}</Text>
        </div>
        <div>
          <Text type="secondary" className="text-xs block mb-1">
            Report ID
          </Text>
          <Text strong>{report.reportId || report.targetId}</Text>
        </div>
        <div>
          <Text type="secondary" className="text-xs block mb-1">
            Reported To
          </Text>
          <Text strong>{report.postedBy}</Text>
        </div>
        <div>
          <Text type="secondary" className="text-xs block mb-1">
            Email
          </Text>
          <Text strong>{report.email || "N/A"}</Text>
        </div>
      </div>

      {/* Attachment */}
      <div className="mb-8">
        <Text type="secondary" className="text-xs block mb-2">
          Attachment
        </Text>
        <div className="inline-block">
          <div className="rounded-lg flex items-center justify-center overflow-hidden">
            {report.media?.[0] || report.image ? (
              <Image
                src={report.media?.[0] || report.image}
                alt="Attachment"
                width={120}
                height={100}
                className="rounded-lg! object-cover shadow-xs border border-gray-100"
                style={{ borderRadius: "8px" }}
                preview={true}
              />
            ) : (
              <Text type="secondary">No Attachment</Text>
            )}
          </div>
        </div>
      </div>

      {/* Note */}
      <div className="mb-8 bg-gray-50 border border-gray-100 rounded-lg p-3">
        <Text className="text-[#09BDC1]! font-bold text-xs block mb-1">
          Note
        </Text>
        <p className="text-gray-700 text-sm leading-relaxed m-0">
          {report.note}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3">
        <AppPopconfirm
          title="Are you sure to delete this report?"
          description="This action cannot be undone."
          onConfirm={() => handleDelete(report.id)}
        >
          <AppButton variant="outlineRed" className="w-20 h-10">
            <DeleteOutlined className="text-lg" />
          </AppButton>
        </AppPopconfirm>
        {report.status?.toLowerCase() === "pending" && (
          <AppPopconfirm
            title="Are you sure to resolve this report?"
            description="This officially closes the issue against the user profile."
            onConfirm={() => handleResolve(report.id, report.status)}
          >
            <AppButton variant="outline" className="w-28 h-10">
              Resolve
            </AppButton>
          </AppPopconfirm>
        )}
      </div>
    </div>
  );

  return (
    <div className="">
      {!limit && (
        <div className="flex justify-between items-center py-4">
          <Title level={2} className="m-0! font-bold">
            Recent Reports
          </Title>
        </div>
      )}

      <AppCard className={limit ? "" : "min-h-[calc(100vh-190px)]"}>
        <AppTable
          loading={isReportsLoading || isFetching}
          columns={columns}
          dataSource={reports}
          rowKey={(record) => record._id || record.id}
          pagination={
            limit
              ? false
              : {
                  current: page,
                  pageSize: limit || 10,
                  total: totalRecords,
                  onChange: (p) => setPage(p),
                }
          }
        />
      </AppCard>

      <AppModal
        title={null}
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          setSelectedReportId(null);
        }}
        {...(detailedReportMap?.reportType === "POST"
          ? { width: 950 }
          : { width: 750 })}
        footer={null}
      >
        {isDetailsLoading ? (
          <div className="p-10 flex text-center justify-center items-center font-bold text-gray-500">
            Loading detailed report data...
          </div>
        ) : detailedReportMap ? (
          detailedReportMap.reportType === "POST" ? (
            renderPostModal(detailedReportMap)
          ) : (
            renderUserModal(detailedReportMap)
          )
        ) : (
          <div className="p-10 text-center text-red-500 font-bold">
            Failed to load report target details!
          </div>
        )}
      </AppModal>
    </div>
  );
};

export default Reports;
