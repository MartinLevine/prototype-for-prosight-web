import { RefreshCw, Zap } from "lucide-react"
import { SliderControl } from "./SliderControl"

const FilmPanel = ({ grain, setGrain, vignette, setVignette, onReset }) => (
    <div className="animate-in fade-in slide-in-from-bottom-4 space-y-6 duration-300">
        <div className="mb-2 flex items-center justify-between">
            <h3 className="text-xs font-bold tracking-wider text-gray-500 uppercase">模拟特效</h3>
            <button
                onClick={onReset}
                className="flex items-center space-x-1 text-xs text-gray-400 transition-colors hover:text-cyan-400">
                <RefreshCw size={10} />
                <span>重置特效</span>
            </button>
        </div>

        <div className="space-y-6 rounded-xl border border-gray-800 bg-gray-800/30 p-4">
            <div className="space-y-3">
                <div className="flex items-center space-x-2">
                    <Zap size={14} className="text-yellow-500" />
                    <span className="text-sm font-bold text-gray-200">颗粒感 (Grain)</span>
                </div>
                <SliderControl
                    label="强度 (Intensity)"
                    value={grain}
                    min={0}
                    max={1}
                    step={0.05}
                    onChange={setGrain}
                    resetValue={0}
                />
            </div>

            <div className="h-px w-full bg-gray-700/50"></div>

            <div className="space-y-3">
                <div className="flex items-center space-x-2">
                    <div className="h-3.5 w-3.5 rounded-full border-2 border-gray-400"></div>
                    <span className="text-sm font-bold text-gray-200">暗角 (Vignette)</span>
                </div>
                <SliderControl
                    label="强度 (Amount)"
                    value={vignette}
                    min={0}
                    max={1}
                    step={0.05}
                    onChange={setVignette}
                    resetValue={0}
                />
            </div>
        </div>
    </div>
)

export { FilmPanel }
