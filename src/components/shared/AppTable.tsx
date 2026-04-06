import { Table, type TableProps, ConfigProvider } from 'antd';
import { twMerge } from 'tailwind-merge';

// Define generic type T for table record
interface AppTableProps<T> extends TableProps<T> {
    className?: string;
}

const AppTable = <T extends object>({ className, ...props }: AppTableProps<T>) => {
    return (
        <ConfigProvider
            theme={{
                components: {
                    Table: {
                        headerBg: '#f9fafb',
                        headerColor: '#4b5563',
                        headerBorderRadius: 8,
                        headerSplitColor: 'transparent',
                        borderColor: '#f3f4f6',
                        rowHoverBg: '#f0fdfa', // Light teal hover
                    },
                },
            }}
        >
            <div className={twMerge("bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden", className)}>
                <Table
                    {...props}
                    pagination={props.pagination ? {
                        position: ['bottomRight'],
                        showSizeChanger: false,
                        ...props.pagination
                    } : false}
                />
            </div>
        </ConfigProvider>
    );
};

export default AppTable;
