import { RotateCcw } from "lucide-react"

const SliderControl = ({ label, value, min, max, step, onChange, resetValue }) => (
    <div className="mb-4 flex flex-col space-y-1">
        <div className="flex items-center justify-between text-xs text-gray-400">
            <span>{label}</span>
            <div className="flex items-center space-x-2">
                <span className="w-8 text-right font-mono text-cyan-400">{value.toFixed(2)}</span>
                <button
                    onClick={() => onChange(resetValue)}
                    className="transition-colors hover:text-white"
                    title="重置此参数">
                    <RotateCcw size={10} />
                </button>
            </div>
        </div>
        <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={e => onChange(parseFloat(e.target.value))}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-gray-700 accent-cyan-500 hover:accent-cyan-400 focus:ring-2 focus:ring-cyan-500/30 focus:outline-none"
        />
    </div>
)

export { SliderControl }
