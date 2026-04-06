import { type FC, type ReactNode } from 'react';
import { Modal, type ModalProps } from 'antd';
import { twMerge } from 'tailwind-merge';
import AppButton from './AppButton';

interface AppModalProps extends ModalProps {
    className?: string;
    children: ReactNode;
}

const AppModal: FC<AppModalProps> = ({
    className,
    children,
    footer,
    okText = "Confirm",
    onOk,
    onCancel,
    confirmLoading,
    ...props
}) => {
    // Custom footer to use AppButtons if no footer is provided
    const defaultFooter = (
        <div className="flex justify-end gap-3 mt-4">
            <AppButton variant="primary" onClick={onOk} loading={confirmLoading}>
                {okText}
            </AppButton>
        </div>
    );

    return (
        <Modal
            footer={footer === undefined ? defaultFooter : footer}
            onCancel={onCancel}
            className={twMerge('custom-modal', className)}
            centered
            maskClosable={false}
            styles={{
                content: { borderRadius: '16px', padding: '24px' },
                header: { marginBottom: '16px', borderRadius: '16px 16px 0 0' }
            } as any}
            {...props}
        >
            {children}
        </Modal>
    );
};

export default AppModal;
