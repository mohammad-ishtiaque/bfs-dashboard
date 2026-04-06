import React, { useMemo } from 'react';
import JoditEditorLib from 'jodit-react';
import { twMerge } from 'tailwind-merge';

interface AppJoditEditorProps {
    value: string;
    onChange: (content: string) => void;
    placeholder?: string;
    className?: string;
    height?: number | string;
}

const AppJoditEditor: React.FC<AppJoditEditorProps> = ({ value, onChange, placeholder, className, height = 500 }) => {

    // Jodit configuration
    const config = useMemo(
        () => ({
            readonly: false,
            placeholder: placeholder || '',
            height: height,
            buttons: [
                'bold', 'italic', 'underline', 'strikethrough', '|',
                'ul', 'ol', '|',
                'fontsize', 'paragraph', '|',
                'table', 'link', '|',
                'align', 'undo', 'redo', '|',
                'hr', 'eraser', 'fullsize'
            ],
            uploader: {
                insertImageAsBase64URI: true,
            },
            showXPathInStatusbar: false,
        }),
        [placeholder, height]
    );

    return (
        <div className={twMerge('app-editor rounded-lg overflow-hidden border border-gray-200', className)}>
            <JoditEditorLib
                value={value}
                config={config}
                onBlur={(newContent) => onChange(newContent)}
            />
        </div>
    );
};

export default AppJoditEditor;
