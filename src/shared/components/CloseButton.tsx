import { Icon } from "@iconify/react";
const CloseButton = ({ onClose }: { onClose: () => void }) => {
    return (
        <button
            type="button"
            onClick={onClose}
            className="ml-auto flex h-8 w-8 items-center justify-center rounded-full text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
            aria-label="Close leaderboard"
        >
            <Icon icon="solar:close-circle-linear" width={24} height={24} />
        </button>)
}

export default CloseButton