export default function Loading() {
    return (
        <>
            <div id="skeleton" className="grid grid-cols-3 gap-6">
            <div className="animate-pulse bg-gray-300 h-80 rounded"></div>
            <div className="animate-pulse bg-gray-300 h-80 rounded"></div>
            <div className="animate-pulse bg-gray-300 h-80 rounded"></div>

            <div className="animate-pulse bg-gray-300 h-80 rounded"></div>
            <div className="animate-pulse bg-gray-300 h-80 rounded"></div>
            <div className="animate-pulse bg-gray-300 h-80 rounded"></div>
        </div>
        </>
    )
}