import { ImageIcon, Scissors, Upload, Download } from "lucide-react"

const Header = ({ onUpload, onDownload, onRemoveBg, isRemoveBgMode, hasImage, fileInputRef }) => {
    return (
        <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-gray-800 bg-gray-900/50 px-6 backdrop-blur-sm">
            <div className="flex items-center space-x-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/20">
                    <ImageIcon size={18} className="text-white" />
                </div>
                <h1 className="text-xl font-bold tracking-tight text-white">
                    ProSight{' '}
                    <span className="ml-1 rounded border border-cyan-500/20 bg-cyan-500/10 px-1.5 py-0.5 text-xs font-normal text-cyan-500">
                        STUDIO
                    </span>
                </h1>
            </div>

            <div className="flex items-center space-x-3">
                {hasImage && !isRemoveBgMode && (
                    <button
                        onClick={onRemoveBg}
                        className="flex items-center space-x-2 rounded-lg border border-purple-500/30 bg-purple-900/30 px-3 py-1.5 text-sm font-medium text-purple-200 transition-all hover:bg-purple-900/50 hover:text-white"
                        title="智能去背 (演示)">
                        <Scissors size={16} />
                        <span className="hidden sm:inline">去背景</span>
                    </button>
                )}

                <button
                    onClick={() => fileInputRef.current.click()}
                    className="flex items-center space-x-2 rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-sm font-medium transition-all hover:border-gray-600 hover:bg-gray-700">
                    <Upload size={16} />
                    <span>上传</span>
                </button>

                <button
                    onClick={onDownload}
                    disabled={!hasImage || isRemoveBgMode}
                    className={`flex items-center space-x-2 rounded-lg px-4 py-2 text-sm font-medium shadow-lg transition-all ${
                        hasImage && !isRemoveBgMode
                            ? 'bg-cyan-600 text-white shadow-cyan-900/20 hover:bg-cyan-500'
                            : 'cursor-not-allowed bg-gray-800 text-gray-500'
                    }`}>
                    <Download size={16} />
                    <span>导出</span>
                </button>
            </div>
        </header>
    )
}

export { Header }
