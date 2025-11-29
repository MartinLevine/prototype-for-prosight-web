import { useState, useRef, useEffect } from "react"
import { ControlPanel } from "./components/ControlPanel"
import { Header } from "./components/Header"
import { PreviewArea } from "./components/PreviewArea"
import { IDENTITY_MATRIX, PRESETS } from "./contants"

export default function App() {
    const [imageSrc, setImageSrc] = useState(null)

    // 滤镜状态
    const [matrix, setMatrix] = useState(IDENTITY_MATRIX)
    const [activePreset, setActivePreset] = useState(0)

    // 胶片模拟状态
    const [grain, setGrain] = useState(0) // 0 to 1
    const [vignette, setVignette] = useState(0) // 0 to 1

    const [activeTab, setActiveTab] = useState('presets') // 'presets' | 'adjust' | 'film'

    // --- 去背景功能状态 ---
    const [isRemoveBgMode, setIsRemoveBgMode] = useState(false)
    const [processedBgImage, setProcessedBgImage] = useState(null)
    const [sliderPosition, setSliderPosition] = useState(50) // 0-100%
    const [isDraggingSlider, setIsDraggingSlider] = useState(false)

    const fileInputRef = useRef(null)
    const canvasRef = useRef(null)
    const imageRef = useRef(null)
    const containerRef = useRef(null)

    // 处理图片上传
    const handleImageUpload = e => {
        const file = e.target.files[0]
        if (file) {
            const reader = new FileReader()
            reader.onload = event => {
                setImageSrc(event.target.result)
                // 重置所有参数
                setMatrix(IDENTITY_MATRIX)
                setGrain(0)
                setVignette(0)
                setActivePreset(0)
                setIsRemoveBgMode(false)
            }
            reader.readAsDataURL(file)
        }
    }

    // 模拟去背景逻辑
    const simulateRemoveBackground = () => {
        if (!imageRef.current) return

        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')
        const img = imageRef.current

        canvas.width = img.naturalWidth
        canvas.height = img.naturalHeight

        ctx.drawImage(img, 0, 0)
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
        const data = imageData.data

        const centerX = canvas.width / 2
        const centerY = canvas.height / 2
        const maxRadius = Math.min(canvas.width, canvas.height) * 0.45

        for (let i = 0; i < data.length; i += 4) {
            const x = (i / 4) % canvas.width
            const y = Math.floor(i / 4 / canvas.width)
            const dist = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2))

            if (dist > maxRadius) {
                const fade = Math.max(0, 1 - (dist - maxRadius) / 100)
                data[i + 3] = data[i + 3] * fade
            }
        }

        ctx.putImageData(imageData, 0, 0)
        setProcessedBgImage(canvas.toDataURL())
        setIsRemoveBgMode(true)
        setSliderPosition(50)
    }

    const confirmRemoveBg = () => {
        setImageSrc(processedBgImage)
        setIsRemoveBgMode(false)
        setProcessedBgImage(null)
    }

    const cancelRemoveBg = () => {
        setIsRemoveBgMode(false)
        setProcessedBgImage(null)
    }

    // 处理滑块拖动
    const handleSliderDrag = e => {
        if (!containerRef.current) return
        const rect = containerRef.current.getBoundingClientRect()
        const x = e.clientX || e.touches?.[0]?.clientX

        if (x === undefined) return

        let percent = ((x - rect.left) / rect.width) * 100
        percent = Math.max(0, Math.min(100, percent))
        setSliderPosition(percent)
    }

    // 鼠标/触摸事件监听
    useEffect(() => {
        const handleMove = e => {
            if (isDraggingSlider) handleSliderDrag(e)
        }
        const handleUp = () => setIsDraggingSlider(false)

        if (isDraggingSlider) {
            window.addEventListener('mousemove', handleMove)
            window.addEventListener('mouseup', handleUp)
            window.addEventListener('touchmove', handleMove)
            window.addEventListener('touchend', handleUp)
        }
        return () => {
            window.removeEventListener('mousemove', handleMove)
            window.removeEventListener('mouseup', handleUp)
            window.removeEventListener('touchmove', handleMove)
            window.removeEventListener('touchend', handleUp)
        }
    }, [isDraggingSlider])

    // 应用预设
    const applyPreset = index => {
        setActivePreset(index)
        setMatrix([...PRESETS[index].matrix])
    }

    // 更新矩阵中的特定值
    const updateMatrixValue = (index, value) => {
        const newMatrix = [...matrix]
        newMatrix[index] = value
        setMatrix(newMatrix)
        setActivePreset(-1) // 标记为自定义
    }

    // 重置功能
    const resetFilm = () => {
        setGrain(0)
        setVignette(0)
    }
    const resetColor = () => {
        setMatrix(IDENTITY_MATRIX)
        setActivePreset(0)
    }

    // 将矩阵转换为 SVG 字符串格式
    const getMatrixString = () => matrix.join(' ')

    // 下载处理后的图片
    const handleDownload = () => {
        if (!imageRef.current || !canvasRef.current) return

        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        const img = imageRef.current

        // 1. 获取准确的尺寸数据
        const naturalWidth = img.naturalWidth
        const renderedWidth = img.clientWidth || 800 // 兜底 800

        canvas.width = img.naturalWidth
        canvas.height = img.naturalHeight

        // 2. 智能计算颗粒频率补偿
        // 预览时频率固定为 0.65
        // 导出时频率需要除以 (原图宽 / 预览宽)
        const scaleFactor = Math.max(1, naturalWidth / renderedWidth)
        const adjustedFreq = Math.max(0.005, 0.65 / scaleFactor)

        // 3. 创建临时 SVG 滤镜 DOM 节点 (影子滤镜)
        // 这种方式最稳健，强制浏览器使用新参数渲染
        const exportFilterId = `proSightExportFilter_${Date.now()}`
        const svgNS = 'http://www.w3.org/2000/svg'
        const tempSvg = document.createElementNS(svgNS, 'svg')
        tempSvg.setAttribute('style', 'position:absolute; width:0; height:0; overflow:hidden;')
        tempSvg.innerHTML = `
      <defs>
        <filter id="${exportFilterId}" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feColorMatrix in="SourceGraphic" result="colorGraded" type="matrix" values="${getMatrixString()}" />
            <feTurbulence 
              type="fractalNoise" 
              baseFrequency="${adjustedFreq}" 
              numOctaves="3" 
              stitchTiles="stitch" 
              result="noise" 
            />
            <feColorMatrix type="saturate" values="0" in="noise" result="monoNoise" />
            <feComponentTransfer in="monoNoise" result="transparentNoise">
                <feFuncA type="linear" slope="${grain}" />
            </feComponentTransfer>
            <feBlend in="transparentNoise" in2="colorGraded" mode="overlay" result="final" />
        </filter>
      </defs>
    `
        document.body.appendChild(tempSvg)

        // 4. 应用滤镜并绘制 (引用新创建的 ID)
        ctx.filter = `url(#${exportFilterId})`
        ctx.drawImage(img, 0, 0)
        ctx.filter = 'none'

        // 5. 清理 DOM
        document.body.removeChild(tempSvg)

        // 6. 绘制暗角
        if (vignette > 0) {
            const w = canvas.width
            const h = canvas.height
            const radius = Math.max(w, h) * 0.8
            const gradient = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, radius)
            gradient.addColorStop(0, 'rgba(0,0,0,0)')
            gradient.addColorStop(0.5 - vignette * 0.3, 'rgba(0,0,0,0)')
            gradient.addColorStop(1, `rgba(0,0,0,${vignette * 0.8})`)
            ctx.globalCompositeOperation = 'multiply'
            ctx.fillStyle = gradient
            ctx.fillRect(0, 0, w, h)
            ctx.globalCompositeOperation = 'source-over'
        }

        // 7. 导出 JPEG
        const link = document.createElement('a')
        link.download = `prosight-edit-${Date.now()}.jpg`
        link.href = canvas.toDataURL('image/jpeg', 0.85)
        link.click()
    }

    return (
        <div className="min-h-screen bg-gray-950 font-sans text-gray-100 selection:bg-cyan-500/30">
            <canvas ref={canvasRef} className="hidden" />
            <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />

            <Header
                onUpload={() => fileInputRef.current.click()}
                onDownload={handleDownload}
                onRemoveBg={simulateRemoveBackground}
                isRemoveBgMode={isRemoveBgMode}
                hasImage={!!imageSrc}
                fileInputRef={fileInputRef}
            />

            <main className="flex h-[calc(100vh-64px)] overflow-hidden">
                <PreviewArea
                    imageSrc={imageSrc}
                    isRemoveBgMode={isRemoveBgMode}
                    processedBgImage={processedBgImage}
                    sliderPosition={sliderPosition}
                    setIsDraggingSlider={setIsDraggingSlider}
                    onConfirmRemoveBg={confirmRemoveBg}
                    onCancelRemoveBg={cancelRemoveBg}
                    imageRef={imageRef}
                    containerRef={containerRef}
                    fileInputRef={fileInputRef}
                    getMatrixString={getMatrixString}
                    grain={grain}
                    vignette={vignette}
                />

                {!isRemoveBgMode && (
                    <ControlPanel
                        activeTab={activeTab}
                        setActiveTab={setActiveTab}
                        activePreset={activePreset}
                        onApplyPreset={applyPreset}
                        matrix={matrix}
                        onUpdateMatrix={updateMatrixValue}
                        grain={grain}
                        setGrain={setGrain}
                        vignette={vignette}
                        setVignette={setVignette}
                        onResetFilm={resetFilm}
                        onResetColor={resetColor}
                    />
                )}
            </main>
        </div>
    )
}
