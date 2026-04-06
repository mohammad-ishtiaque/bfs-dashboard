import { type FC, useState } from "react";
import { Typography, type TableProps, Space, Image, Tag } from "antd";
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
import AppPopconfirm from "../../components/shared/AppPopconfirm";
import {
  useGetPostsQuery,
  useDeletePostMutation,
  useGetPostByIdQuery,
} from "../../RTK/content/postApi";

const { Title, Text } = Typography;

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

const ContentManagement: FC = () => {
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch lists
  const { data: postsResponse, isLoading: isPostsLoading } = useGetPostsQuery();

  // Fetch details when modal is open
  const { data: detailsResponse, isLoading: isDetailsLoading } =
    useGetPostByIdQuery(selectedPostId as string, {
      skip: !selectedPostId,
    });

  const [deletePost] = useDeletePostMutation();

  const posts = postsResponse?.data || [];
  const details = detailsResponse?.data;

  const handleDelete = async (id: string) => {
    try {
      await deletePost(id).unwrap();
    } catch (error) {
      console.error("Failed to delete post:", error);
    }
  };

  const handleView = (id: string) => {
    setSelectedPostId(id);
    setIsModalOpen(true);
  };

  const columns: TableProps<any>["columns"] = [
    {
      title: "Posted By",
      key: "postedBy",
      render: (_, record) => record.user?.name || "N/A",
    },
    {
      title: "Post Title",
      dataIndex: "displayTitle",
      key: "displayTitle",
      ellipsis: true,
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price: number) => (
        <Text strong className="text-[#09BDC1]!">
          ${price?.toLocaleString()}
        </Text>
      ),
    },
    {
      title: "Media",
      dataIndex: "media",
      key: "media",
      render: (media: any[]) => {
        const item = media?.[0];

        if (!item) {
          return (
            <img
              src="https://placehold.co/48x48?text=No+Media"
              width={48}
              height={48}
              className="rounded-md object-cover"
            />
          );
        }

        if (item.type === "video") {
          return (
            <video
              src={item.url}
              className="rounded-md object-cover h-12 w-12"
            />
          );
        }

        return (
          <Image
            src={item.url}
            alt="Post media"
            width={48}
            height={48}
            className="rounded-md object-cover"
            preview={false}
          />
        );
      },
    },
    {
      title: "Location",
      dataIndex: "location",
      key: "location",
    },
    {
      title: "Post Date",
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
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space>
          <AppButton
            variant="outline"
            icon={<EyeOutlined />}
            onClick={() => handleView(record._id)}
          >
            View
          </AppButton>
          <AppPopconfirm
            title="Are you sure to delete this post?"
            onConfirm={() => handleDelete(record._id)}
          >
            <AppButton variant="red" icon={<DeleteOutlined />}>
              Delete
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
          Content Management
        </Title>
      </div>

      <AppCard className="min-h-[calc(100vh-190px)]">
        <AppTable
          loading={isPostsLoading}
          columns={columns}
          dataSource={posts}
          rowKey="_id"
          pagination={{
            pageSize: 15,
            total: postsResponse?.meta?.total || 0,
          }}
        />
      </AppCard>

      <AppModal
        title={null}
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          setSelectedPostId(null);
        }}
        width={850}
        footer={null}
      >
        {isDetailsLoading ? (
          <div className="p-10 text-center font-bold text-gray-500">
            Loading post details...
          </div>
        ) : details ? (
          <div>
            {/* Image/Video Gallery */}
            <div
              className="flex gap-3 overflow-x-auto pb-4 my-4"
              style={{ scrollbarWidth: "thin" }}
            >
              {details.media?.length === 0 ? (
                <div className="flex items-center justify-center h-28 w-full">
                  <p className="text-gray-500">No media available</p>
                </div>
              ) : (
                details.media?.map((m: any, index: number) => (
                  <div key={index} className="shrink-0">
                    {m.type === "video" ? (
                      <div
                        className="relative rounded-xl overflow-hidden"
                        style={{ width: 240, height: 160 }}
                      >
                        <video src={m.url} className="w-full h-full" controls />
                      </div>
                    ) : (
                      <Image
                        src={m.url}
                        alt={`${details.displayTitle} - ${index + 1}`}
                        width={240}
                        height={160}
                        className="rounded-xl! object-cover"
                        style={{ borderRadius: "12px" }}
                      />
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Title, Price & Location */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 m-0 mb-1">
                  {details.displayTitle || details.title}
                </h2>
                <p className="text-[#09BDC1] font-bold text-base m-0">
                  $ {details.price?.toLocaleString()}
                </p>
              </div>
              <Tag className="rounded-full! px-4! py-1! text-sm! border-gray-300! text-gray-700! bg-white!">
                {details.location}
              </Tag>
            </div>

            {/* Overview Section */}
            <div className="mb-6">
              <h3 className="text-base font-semibold text-gray-900 mb-4">
                Overview
              </h3>
              <div className="grid grid-cols-4 gap-y-5 gap-x-4">
                {overviewItems.map((item) => {
                  let value = "N/A";
                  if (item.key === "engine") {
                    value =
                      details.boatEngine?.engines?.[0]?.engineModel ||
                      details.boatEngine?.engines?.[0]?.engineMake ||
                      "N/A";
                  } else if (item.key === "totalPower") {
                    value = details.boatEngine?.engines?.[0]?.horsePower
                      ? `${details.boatEngine.engines[0].horsePower} HP`
                      : "N/A";
                  } else if (item.key === "length") {
                    value = details.boatInfo?.length
                      ? `${details.boatInfo.length} ft`
                      : "N/A";
                  } else if (item.key === "year") {
                    value = details.boatInfo?.year?.toString() || "N/A";
                  } else if (item.key === "engineHours") {
                    value =
                      details.boatEngine?.engines?.[0]?.engineHours?.toString() ||
                      "N/A";
                  } else if (item.key === "class") {
                    value = details.boatInfo?.category || "N/A";
                  } else if (item.key === "model") {
                    value = details.boatInfo?.model || "N/A";
                  } else if (item.key === "capacity") {
                    value =
                      details.boatInfo?.peopleCapacity?.toString() || "N/A";
                  }

                  return (
                    <div key={item.key} className="flex items-start gap-3">
                      <div className="text-[#09BDC1] mt-0.5 shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-[#09BDC1] text-sm font-medium m-0 leading-tight">
                          {item.label}
                        </p>
                        <p className="text-gray-800 text-sm font-semibold m-0 mt-0.5">
                          {value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Divider */}
            <hr className="border-gray-200 my-5" />

            {/* Description Section */}
            <div>
              <h3 className="text-base font-semibold text-gray-900 mb-3">
                Description
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed m-0 whitespace-pre-wrap">
                {details.boatInfo?.description || details.caption}
              </p>
            </div>
          </div>
        ) : (
          <div className="p-10 text-center text-red-500 font-bold">
            Failed to load post details!
          </div>
        )}
      </AppModal>
    </div>
  );
};

export default ContentManagement;
