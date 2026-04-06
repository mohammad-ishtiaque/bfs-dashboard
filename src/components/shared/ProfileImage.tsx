import React, { useState } from "react";

const FALLBACK_IMAGE =
    "https://placehold.net/avatar.svg?text=TF&bg=212121";

interface ProfileImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
    alt?: string;
    className?: string;
    src?: string;
}

const ProfileImage: React.FC<ProfileImageProps> = ({ alt = "image", className = "", src, ...props }) => {
    const [failedSrc, setFailedSrc] = useState<string | null | undefined>(null);

    const useFallback = failedSrc === src;
    const imageSource = useFallback ? FALLBACK_IMAGE : src || FALLBACK_IMAGE;

    return (
        <img
            src={imageSource}
            alt={alt}
            className={`rounded-full object-cover ${className}`}
            {...props}
            onError={() => setFailedSrc(src)}
        />
    );
};

export default ProfileImage;