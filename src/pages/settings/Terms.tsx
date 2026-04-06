import { type FC, useState, useEffect } from "react";
import { Typography } from "antd";
import AppEditor from "../../components/shared/JoditEditor";
import AppButton from "../../components/shared/AppButton";
import AppCard from "../../components/shared/AppCard";
import {
  useGetTermsQuery,
  useUpdateTermsMutation,
} from "../../RTK/setting/terms/termsApi";
import toast from "../../utils/toast";

const { Title } = Typography;

const Terms: FC = () => {
  const { data, isLoading } = useGetTermsQuery(undefined);
  const [updateTerms, { isLoading: isSaving }] = useUpdateTermsMutation();
  const [content, setContent] = useState<string>("");

  useEffect(() => {
    if (data?.data?.content) {
      setContent(data.data.content);
    }
  }, [data]);

  const handleSave = async () => {
    try {
      await updateTerms({ content }).unwrap();
      toast.success("Terms & Conditions saved successfully!");
    } catch (error) {
      toast.error("Failed to save Terms & Conditions.");
      console.error(error);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center py-4">
        <Title level={2} className="m-0! font-bold">
          Terms &amp; Conditions
        </Title>
        <AppButton onClick={handleSave} loading={isSaving}>
          Save Changes
        </AppButton>
      </div>

      <AppCard className="p-6 min-h-[calc(100vh-190px)]">
        {isLoading ? (
          <div className="animate-pulse space-y-3">
            <div className="h-4 bg-gray-200 rounded w-3/4" />
            <div className="h-4 bg-gray-200 rounded w-full" />
            <div className="h-4 bg-gray-200 rounded w-5/6" />
          </div>
        ) : (
          <AppEditor
            value={content}
            onChange={(newContent) => setContent(newContent)}
            placeholder=""
            height={600}
          />
        )}
      </AppCard>
    </div>
  );
};

export default Terms;
