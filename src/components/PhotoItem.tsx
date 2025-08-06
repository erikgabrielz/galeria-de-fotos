import { PhotoType } from "@/types/PhotoType";

type Props = {
    photo: PhotoType;
    onClick: () => void;
}

export const PhotoItem = ({ photo, onClick }: Props) => {
    return (
        <div onClick={onClick} className="cursor-pointer hover:opacity-80">
            <img src={`/assets/${photo.url}`} alt="" className="w-full" />
        </div>
    );
}