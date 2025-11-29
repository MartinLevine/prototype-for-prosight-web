import { PRESETS } from "@/contants"
import { Check } from "lucide-react"

const PresetList = ({ activePreset, onApplyPreset }) => (
    <div className="grid grid-cols-1 gap-3">
        {PRESETS.map((preset, idx) => (
            <button
                key={idx}
                onClick={() => onApplyPreset(idx)}
                className={`group relative flex items-center rounded-xl border p-3 transition-all ${
                    activePreset === idx
                        ? 'border-cyan-500/50 bg-cyan-900/20 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                        : 'border-gray-700 bg-gray-800/50 hover:border-gray-600 hover:bg-gray-800'
                }`}>
                <div className="mr-3 flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-gray-700 bg-gray-900">
                    <svg className="h-full w-full">
                        <defs>
                            <filter id={`preset-thumb-${idx}`} colorInterpolationFilters="sRGB">
                                <feColorMatrix type="matrix" values={preset.matrix.join(' ')} />
                            </filter>
                        </defs>
                        <rect
                            width="100%"
                            height="100%"
                            filter={`url(#preset-thumb-${idx})`}
                            fill={idx === 0 ? '#334155' : `url(#thumb-grad)`}
                        />
                        <linearGradient id="thumb-grad" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#f43f5e" />
                            <stop offset="50%" stopColor="#eab308" />
                            <stop offset="100%" stopColor="#3b82f6" />
                        </linearGradient>
                    </svg>
                </div>
                <div className="flex-1 text-left">
                    <span
                        className={`block text-sm font-medium ${activePreset === idx ? 'text-cyan-400' : 'text-gray-200'}`}>
                        {preset.name}
                    </span>
                </div>
                {activePreset === idx && <Check size={16} className="text-cyan-400" />}
            </button>
        ))}
    </div>
)

export { PresetList }
