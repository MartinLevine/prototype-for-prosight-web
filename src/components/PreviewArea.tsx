import { Sliders, X, CheckIcon, Upload } from "lucide-react"

const PreviewArea = ({
    imageSrc,
    isRemoveBgMode,
    processedBgImage,
    sliderPosition,
    setIsDraggingSlider,
    onConfirmRemoveBg,
    onCancelRemoveBg,
    imageRef,
    containerRef,
    fileInputRef,
    getMatrixString,
    grain,
    vignette
}) => {
    return (
        <div className="group relative flex flex-1 items-center justify-center overflow-hidden bg-gray-950 p-8">
            <div
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                    backgroundImage: 'radial-gradient(#334155 1px, transparent 1px)',
                    backgroundSize: '24px 24px'
                }}></div>

            {imageSrc ? (
                <div className="relative inline-block max-h-full max-w-full">
                    {/* === 正常滤镜预览模式 === */}
                    {!isRemoveBgMode && (
                        <div className="relative overflow-hidden rounded-sm border border-gray-800 shadow-2xl shadow-black">
                            {/* SVG 滤镜定义 - 这里的参数专门用于屏幕预览 */}
                            <svg className="absolute h-0 w-0">
                                <defs>
                                    <filter
                                        id="proSightFilter"
                                        x="0%"
                                        y="0%"
                                        width="100%"
                                        height="100%"
                                        colorInterpolationFilters="sRGB">
                                        <feColorMatrix
                                            in="SourceGraphic"
                                            result="colorGraded"
                                            type="matrix"
                                            values={getMatrixString()}
                                        />
                                        <feTurbulence
                                            id="proSightTurbulence"
                                            type="fractalNoise"
                                            baseFrequency="0.65"
                                            numOctaves="3"
                                            stitchTiles="stitch"
                                            result="noise"
                                        />
                                        <feColorMatrix type="saturate" values="0" in="noise" result="monoNoise" />
                                        <feComponentTransfer in="monoNoise" result="transparentNoise">
                                            <feFuncA type="linear" slope={grain} />
                                        </feComponentTransfer>
                                        <feBlend
                                            in="transparentNoise"
                                            in2="colorGraded"
                                            mode="overlay"
                                            result="final"
                                        />
                                    </filter>
                                </defs>
                            </svg>

                            <div className="relative overflow-hidden" style={{ display: 'inline-block' }}>
                                <img
                                    ref={imageRef}
                                    src={imageSrc}
                                    alt="Preview"
                                    className="relative z-10 block max-h-[80vh] max-w-full object-contain"
                                    style={{ filter: 'url(#proSightFilter)' }}
                                />
                                <div
                                    className="pointer-events-none absolute inset-0 z-20 mix-blend-multiply"
                                    style={{
                                        background: `radial-gradient(circle, rgba(0,0,0,0) ${50 - vignette * 30}%, rgba(0,0,0,${vignette * 0.8}) 100%)`
                                    }}
                                />
                            </div>
                        </div>
                    )}

                    {/* === 去背景对比模式 === */}
                    {isRemoveBgMode && processedBgImage && (
                        <div className="flex flex-col items-center space-y-4">
                            <div
                                ref={containerRef}
                                className="relative cursor-ew-resize overflow-hidden rounded-sm border border-gray-800 shadow-2xl shadow-black select-none"
                                style={{ maxHeight: '75vh' }}
                                onMouseDown={() => setIsDraggingSlider(true)}
                                onTouchStart={() => setIsDraggingSlider(true)}>
                                {/* 底部棋盘格 */}
                                <div
                                    className="absolute inset-0 z-0 bg-white"
                                    style={{
                                        backgroundImage: `
                            linear-gradient(45deg, #ccc 25%, transparent 25%), 
                            linear-gradient(-45deg, #ccc 25%, transparent 25%), 
                            linear-gradient(45deg, transparent 75%, #ccc 75%), 
                            linear-gradient(-45deg, transparent 75%, #ccc 75%)
                          `,
                                        backgroundSize: '20px 20px',
                                        backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
                                    }}
                                />

                                <img
                                    src={imageSrc}
                                    alt="Original"
                                    className="relative z-10 block max-h-[75vh] max-w-full"
                                    style={{ pointerEvents: 'none' }}
                                />

                                <div
                                    className="absolute inset-0 z-20 overflow-hidden"
                                    style={{
                                        clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`
                                    }}>
                                    <img
                                        src={processedBgImage}
                                        alt="No BG"
                                        className="h-full w-full object-contain"
                                        style={{ pointerEvents: 'none' }}
                                    />
                                    <div className="absolute top-4 left-4 rounded bg-black/50 px-2 py-1 text-xs text-white backdrop-blur">
                                        已去背
                                    </div>
                                </div>

                                <div className="pointer-events-none absolute top-4 right-4 z-20 rounded bg-black/50 px-2 py-1 text-xs text-white backdrop-blur">
                                    原图
                                </div>

                                <div
                                    className="absolute top-0 bottom-0 z-30 flex w-1 items-center justify-center bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] transition-colors hover:bg-cyan-400"
                                    style={{ left: `${sliderPosition}%` }}>
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-800 shadow-lg">
                                        <Sliders size={16} className="rotate-90" />
                                    </div>
                                </div>
                            </div>

                            <div className="animate-in fade-in slide-in-from-bottom-8 z-50 flex items-center space-x-4 rounded-xl border border-gray-700 bg-gray-900/90 px-6 py-3 shadow-xl backdrop-blur">
                                <span className="text-sm font-medium text-gray-300">保留去背结果？</span>
                                <div className="h-4 w-px bg-gray-700"></div>
                                <button
                                    onClick={onCancelRemoveBg}
                                    className="flex items-center space-x-1 px-2 py-1 text-sm text-gray-400 transition-colors hover:text-white">
                                    <X size={16} />
                                    <span>取消</span>
                                </button>
                                <button
                                    onClick={onConfirmRemoveBg}
                                    className="flex items-center space-x-1 rounded-lg bg-cyan-600 px-4 py-1.5 text-sm font-medium text-white shadow-lg shadow-cyan-900/20 transition-all hover:bg-cyan-500">
                                    <CheckIcon size={16} />
                                    <span>完成</span>
                                </button>
                            </div>

                            <p className="mt-2 text-xs text-gray-500">
                                提示：拖动分割线查看效果。演示模式仅保留中心区域。
                            </p>
                        </div>
                    )}
                </div>
            ) : (
                <div
                    className="flex cursor-pointer flex-col items-center justify-center space-y-4 rounded-2xl border-2 border-dashed border-gray-800 p-12 text-gray-500 transition-colors hover:border-gray-700"
                    onClick={() => fileInputRef.current.click()}>
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-900">
                        <Upload size={32} className="text-gray-600" />
                    </div>
                    <p className="text-lg">拖拽或点击上传照片</p>
                    <p className="text-sm text-gray-600">支持 JPG, PNG, WEBP</p>
                </div>
            )}
        </div>
    )
}

export { PreviewArea }
