import { AdjustmentPanel } from "./AdjustmentPanel"
import { FilmPanel } from "./FilmPanel"
import { PresetList } from "./PresetList"
import { Layers, Sliders, Film } from "lucide-react"

const ControlPanel = ({
    activeTab,
    setActiveTab,
    activePreset,
    onApplyPreset,
    matrix,
    onUpdateMatrix,
    grain,
    setGrain,
    vignette,
    setVignette,
    onResetFilm,
    onResetColor
}) => {
    return (
        <div className="z-30 flex h-full w-80 flex-col border-l border-gray-800 bg-gray-900 shadow-xl">
            <div className="flex border-b border-gray-800">
                <button
                    onClick={() => setActiveTab('presets')}
                    className={`relative flex flex-1 items-center justify-center space-x-2 py-4 text-sm font-medium transition-colors ${
                        activeTab === 'presets'
                            ? 'bg-gray-800/50 text-cyan-400'
                            : 'text-gray-400 hover:bg-gray-800/30 hover:text-gray-200'
                    }`}>
                    <Layers size={16} />
                    <span>预设</span>
                    {activeTab === 'presets' && <div className="absolute right-0 bottom-0 left-0 h-0.5 bg-cyan-500" />}
                </button>
                <button
                    onClick={() => setActiveTab('adjust')}
                    className={`relative flex flex-1 items-center justify-center space-x-2 py-4 text-sm font-medium transition-colors ${
                        activeTab === 'adjust'
                            ? 'bg-gray-800/50 text-cyan-400'
                            : 'text-gray-400 hover:bg-gray-800/30 hover:text-gray-200'
                    }`}>
                    <Sliders size={16} />
                    <span>调色</span>
                    {activeTab === 'adjust' && <div className="absolute right-0 bottom-0 left-0 h-0.5 bg-cyan-500" />}
                </button>
                <button
                    onClick={() => setActiveTab('film')}
                    className={`relative flex flex-1 items-center justify-center space-x-2 py-4 text-sm font-medium transition-colors ${
                        activeTab === 'film'
                            ? 'bg-gray-800/50 text-cyan-400'
                            : 'text-gray-400 hover:bg-gray-800/30 hover:text-gray-200'
                    }`}>
                    <Film size={16} />
                    <span>胶片</span>
                    {activeTab === 'film' && <div className="absolute right-0 bottom-0 left-0 h-0.5 bg-cyan-500" />}
                </button>
            </div>

            <div className="scrollbar-thin scrollbar-thumb-gray-700 flex-1 overflow-y-auto p-6">
                {activeTab === 'presets' && <PresetList activePreset={activePreset} onApplyPreset={onApplyPreset} />}

                {activeTab === 'film' && (
                    <FilmPanel
                        grain={grain}
                        setGrain={setGrain}
                        vignette={vignette}
                        setVignette={setVignette}
                        onReset={onResetFilm}
                    />
                )}

                {activeTab === 'adjust' && (
                    <AdjustmentPanel matrix={matrix} onUpdateMatrix={onUpdateMatrix} onReset={onResetColor} />
                )}
            </div>
        </div>
    )
}

export { ControlPanel }
