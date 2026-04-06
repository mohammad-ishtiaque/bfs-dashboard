import React, { useState } from 'react';
import { Typography, Collapse } from 'antd';
import { PlusOutlined, DownOutlined, DeleteOutlined } from '@ant-design/icons';
import AppButton from '../../components/shared/AppButton';
import AppPopconfirm from '../../components/shared/AppPopconfirm';
import AppModal from '../../components/shared/AppModal';
import AppInput from '../../components/shared/AppInput';
import AppCard from '../../components/shared/AppCard';

const { Title } = Typography;
const { Panel } = Collapse;

interface FAQItem {
    id: string;
    question: string;
    answer: string;
}

const mockFAQs: FAQItem[] = [
    {
        id: '1',
        question: '1. How Is My Well-Being Score Calculated?',
        answer: 'Your well-being score is calculated based on a combination of your daily activities, sleep quality, and self-reported mood. We use advanced algorithms to provide you with a comprehensive overview of your health.',
    },
    {
        id: '2',
        question: '2. Why Did My Score Change Today?',
        answer: 'Your score changes daily based on new data inputs. If you logged less sleep or higher stress levels, your score might decrease temporarily. Consistent healthy habits will improve it over time.',
    },
    {
        id: '3',
        question: '3. How Does The AI Assistant Help Me?',
        answer: 'The AI Assistant analyzes your health patterns to provide personalized recommendations, wellness tips, and reminders to help you stay on track with your physical and mental health goals.',
    },
    {
        id: '4',
        question: '4. How Can I Improve My Sleep Score?',
        answer: 'To improve your sleep score, try maintaining a consistent sleep schedule, reducing screen time before bed, and ensuring your sleeping environment is dark and cool.',
    },
    {
        id: '5',
        question: '5. How Much Water Should I Drink Daily?',
        answer: 'It is generally recommended to drink about 8 glasses (2 liters) of water a day, but individual needs may vary based on activity level and climate.',
    },
];

const FAQ: React.FC = () => {
    const [faqs, setFaqs] = useState<FAQItem[]>(mockFAQs);
    const [activeKey, setActiveKey] = useState<string | string[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState({ question: '', answer: '' });

    const onChange = (key: string | string[]) => {
        setActiveKey(key);
    };

    const handleAdd = () => {
        setEditingId(null);
        setFormData({ question: '', answer: '' });
        setIsModalOpen(true);
    };

    const handleEdit = (faq: FAQItem) => {
        setEditingId(faq.id);
        setFormData({ question: faq.question, answer: faq.answer });
        setIsModalOpen(true);
    };

    const handleDelete = (id: string) => {
        setFaqs(faqs.filter(f => f.id !== id));
        setActiveKey([]);
    };

    const handleSave = () => {
        if (!formData.question.trim() || !formData.answer.trim()) return;

        if (editingId) {
            setFaqs(faqs.map(f => f.id === editingId ? { ...f, ...formData } : f));
        } else {
            const newFaq: FAQItem = {
                id: Date.now().toString(),
                ...formData
            };
            setFaqs([...faqs, newFaq]);
        }
        setIsModalOpen(false);
    };

    return (
        <div className="">
            {/* Header */}
            <div className="flex justify-between items-center py-4">
                <Title level={2} className="m-0! font-bold">FAQs</Title>
                <AppButton
                    variant="primary"
                    icon={<PlusOutlined />}
                    onClick={handleAdd}
                >
                    Add FAQs
                </AppButton>
            </div>

            {/* FAQ List */}
            <AppCard className="bg-white/50! min-h-[calc(100vh-190px)]!">
                <div className="space-y-3!">
                    <Collapse
                        activeKey={activeKey}
                        onChange={onChange}
                        ghost
                        expandIconPosition="end"
                        expandIcon={({ isActive }) => <DownOutlined rotate={isActive ? 180 : 0} />}
                    >
                        {faqs.map((faq) => (
                            <Panel
                                header={
                                    <span className="font-semibold! text-gray-600! text-base!">
                                        {faq.question}
                                    </span>
                                }
                                key={faq.id}
                                className="bg-white rounded-xl shadow-xs mb-4 border-0 overflow-hidden"
                                style={{
                                    padding: '8px 4px',
                                }}
                            >
                                <p className="text-gray-600!">{faq.answer}</p>
                                <div className="flex gap-2 mt-6 items-center">
                                    <AppButton
                                        variant="outline"
                                        icon={<PlusOutlined />}
                                        onClick={() => handleEdit(faq)}
                                    >
                                        Edit
                                    </AppButton>
                                    <AppPopconfirm
                                        title="Are you sure to delete this FAQ?"
                                        onConfirm={() => handleDelete(faq.id)}
                                    >
                                        <AppButton
                                            variant="red"
                                            icon={<DeleteOutlined />}
                                        >
                                            Delete
                                        </AppButton>
                                    </AppPopconfirm>
                                </div>
                            </Panel>
                        ))}
                    </Collapse>
                </div>
            </AppCard>

            {/* Add/Edit Modal */}
            <AppModal
                title={editingId ? "Edit FAQ" : "Add New FAQ"}
                open={isModalOpen}
                onOk={handleSave}
                onCancel={() => setIsModalOpen(false)}
                okText={editingId ? "Save Changes" : "Add FAQ"}
            >
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Question</label>
                        <AppInput
                            placeholder="Enter question"
                            value={formData.question}
                            onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Answer</label>
                        <AppInput.TextArea
                            rows={4}
                            placeholder="Enter answer"
                            value={formData.answer}
                            onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
                        />
                    </div>
                </div>
            </AppModal>
        </div>
    );
};

export default FAQ;
