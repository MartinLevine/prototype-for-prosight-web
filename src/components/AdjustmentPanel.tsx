import { SliderControl } from "./SliderControl"
import { RefreshCw } from "lucide-react"

const AdjustmentPanel = ({ matrix, onUpdateMatrix, onReset }) => (
    <div className="space-y-6">
        <div className="mb-2 flex items-center justify-between">
            <h3 className="text-xs font-bold tracking-wider text-gray-500 uppercase">RGBA 通道混色器</h3>
            <button
                onClick={onReset}
                className="flex items-center space-x-1 text-xs text-gray-400 transition-colors hover:text-cyan-400">
                <RefreshCw size={10} />
                <span>重置色彩</span>
            </button>
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-800/30 p-4">
            <div className="mb-3 flex items-center space-x-2">
                <div className="h-2 w-2 rounded-full bg-red-500"></div>
                <span className="text-sm font-bold text-red-200">Red Channel</span>
            </div>
            <SliderControl
                label="Intensity (Gain)"
                value={matrix[0]}
                min={0}
                max={2}
                step={0.05}
                onChange={v => onUpdateMatrix(0, v)}
                resetValue={1}
            />
            <SliderControl
                label="Offset"
                value={matrix[4]}
                min={-0.5}
                max={0.5}
                step={0.01}
                onChange={v => onUpdateMatrix(4, v)}
                resetValue={0}
            />
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-800/30 p-4">
            <div className="mb-3 flex items-center space-x-2">
                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                <span className="text-sm font-bold text-green-200">Green Channel</span>
            </div>
            <SliderControl
                label="Intensity (Gain)"
                value={matrix[6]}
                min={0}
                max={2}
                step={0.05}
                onChange={v => onUpdateMatrix(6, v)}
                resetValue={1}
            />
            <SliderControl
                label="Offset"
                value={matrix[9]}
                min={-0.5}
                max={0.5}
                step={0.01}
                onChange={v => onUpdateMatrix(9, v)}
                resetValue={0}
            />
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-800/30 p-4">
            <div className="mb-3 flex items-center space-x-2">
                <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                <span className="text-sm font-bold text-blue-200">Blue Channel</span>
            </div>
            <SliderControl
                label="Intensity (Gain)"
                value={matrix[12]}
                min={0}
                max={2}
                step={0.05}
                onChange={v => onUpdateMatrix(12, v)}
                resetValue={1}
            />
            <SliderControl
                label="Offset"
                value={matrix[14]}
                min={-0.5}
                max={0.5}
                step={0.01}
                onChange={v => onUpdateMatrix(14, v)}
                resetValue={0}
            />
        </div>

        <div className="rounded-xl border border-gray-800 bg-gray-800/30 p-4">
            <div className="mb-3 flex items-center space-x-2">
                <div className="h-2 w-2 rounded-full bg-gray-400"></div>
                <span className="text-sm font-bold text-gray-200">Alpha & Global</span>
            </div>
            <SliderControl
                label="Alpha Gain"
                value={matrix[18]}
                min={0}
                max={2}
                step={0.05}
                onChange={v => onUpdateMatrix(18, v)}
                resetValue={1}
            />
        </div>
    </div>
)

export { AdjustmentPanel }
