import React, { useState, useEffect } from "react";
import { Tag, Input, Select } from "antd";
import AppModal from "../../../components/shared/AppModal";
import AppButton from "../../../components/shared/AppButton";
import { type ContactMessage } from "./Contact";
import { useRespondToSupportMutation } from "../../../RTK/setting/support/supportApi";
import toast from "../../../utils/toast";

const { TextArea } = Input;

interface MessageDetailsModalProps {
  open: boolean;
  onClose: () => void;
  message: ContactMessage | null;
}

const MessageDetailsModal: React.FC<MessageDetailsModalProps> = ({
  open,
  onClose,
  message,
}) => {
  const [respond, { isLoading }] = useRespondToSupportMutation();
  const [status, setStatus] = useState<string>("RESOLVED");
  const [adminResponse, setAdminResponse] = useState<string>("");

  // Prefill when opening an existing resolved message
  useEffect(() => {
    if (message) {
      setStatus(message.status);
      setAdminResponse(message.adminResponse ?? "");
    }
  }, [message]);

  const handleSubmit = async () => {
    if (!message) return;
    if (!adminResponse.trim()) {
      toast.error("Please enter an admin response.");
      return;
    }
    try {
      await respond({ id: message._id, status, adminResponse }).unwrap();
      toast.success("Response submitted successfully!");
      onClose();
    } catch (error) {
      toast.error("Failed to submit response.");
      console.error(error);
    }
  };

  return (
    <AppModal
      title="Message Details"
      open={open}
      onCancel={onClose}
      width={600}
      footer={
        <div className="flex justify-end gap-2">
          <AppButton variant="outline" onClick={onClose}>
            Cancel
          </AppButton>
          <AppButton
            variant="primary"
            loading={isLoading}
            onClick={handleSubmit}
            disabled={message?.status === "RESOLVED"}
          >
            Submit Response
          </AppButton>
        </div>
      }
    >
      {message && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-gray-500 text-sm font-medium">Name</h4>
              <p className="font-semibold text-gray-700">{message.name}</p>
            </div>
            <div>
              <h4 className="text-gray-500 text-sm font-medium">Date</h4>
              <p className="font-semibold text-gray-700">
                {new Date(message.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-gray-500 text-sm font-medium">Email</h4>
              <p className="font-semibold text-gray-700">{message.email}</p>
            </div>
            <div>
              <h4 className="text-gray-500 text-sm font-medium">
                Current Status
              </h4>
              <Tag color={message.status === "RESOLVED" ? "green" : "orange"}>
                {message.status}
              </Tag>
            </div>
          </div>

          <div>
            <h4 className="text-gray-500 text-sm font-medium">Sent By</h4>
            <p className="font-semibold text-gray-700">
              {message.userId?.name}
              <span className="text-xs text-gray-400 font-normal ml-2">
                ({message.userId?.role})
              </span>
            </p>
            <p className="text-sm text-gray-500">{message.userId?.email}</p>
          </div>

          <div>
            <h4 className="text-gray-500 text-sm font-medium mb-1">Message</h4>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 text-gray-700 whitespace-pre-wrap">
              {message.message}
            </div>
          </div>

          {/* Response form — hidden if already resolved */}
          {message.status !== "RESOLVED" ? (
            <div className="space-y-3 pt-2 border-t border-gray-100">
              <div>
                <h4 className="text-gray-500 text-sm font-medium mb-1">
                  Set Status
                </h4>
                <Select
                  className="w-full"
                  value={status}
                  onChange={setStatus}
                  options={[
                    { label: "Resolved", value: "RESOLVED" },
                    { label: "Pending", value: "PENDING" },
                  ]}
                />
              </div>
              <div>
                <h4 className="text-gray-500 text-sm font-medium mb-1">
                  Admin Response
                </h4>
                <TextArea
                  rows={4}
                  value={adminResponse}
                  onChange={(e) => setAdminResponse(e.target.value)}
                  placeholder="Write your response here..."
                />
              </div>
            </div>
          ) : (
            <div>
              <h4 className="text-gray-500 text-sm font-medium mb-1">
                Admin Response
              </h4>
              <div className="bg-teal-50 p-4 rounded-lg border border-teal-100 text-gray-700 whitespace-pre-wrap">
                {message.adminResponse}
              </div>
            </div>
          )}
        </div>
      )}
    </AppModal>
  );
};

export default MessageDetailsModal;
