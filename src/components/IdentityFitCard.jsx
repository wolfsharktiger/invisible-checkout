import { Card } from './Card';
import { User } from 'lucide-react';

export function IdentityFitCard() {
    return (
        <Card title="Identity & Fit Core" icon={User} delay={0.1}>
            <div className="space-y-8">
                {/* Measurements */}
                <div className="flex justify-between items-center pb-6 border-b border-neutral-50">
                    <div className="text-center flex-1 border-r border-neutral-50">
                        <div className="text-3xl font-light text-neutral-900 tracking-tight">5'10"</div>
                        <div className="text-[10px] font-semibold text-neutral-400 mt-2 uppercase tracking-widest">Height</div>
                    </div>
                    <div className="text-center flex-1">
                        <div className="text-3xl font-light text-neutral-900 tracking-tight">175 <span className="text-sm text-neutral-400 font-normal">lbs</span></div>
                        <div className="text-[10px] font-semibold text-neutral-400 mt-2 uppercase tracking-widest">Weight</div>
                    </div>
                </div>

                {/* Fit Preference */}
                <div>
                    <div className="flex justify-between text-[10px] font-semibold text-neutral-400 mb-3 uppercase tracking-widest">
                        <span>Relaxed</span>
                        <span>Tailored</span>
                    </div>
                    <div className="relative h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                        <div className="absolute top-0 left-0 h-full w-[70%] bg-neutral-800 rounded-full" />
                    </div>
                    <div className="text-center mt-3 text-xs text-neutral-500">Preference: <span className="text-neutral-900 font-medium">Slightly Tailored</span></div>
                </div>

                {/* Color Palette */}
                <div>
                    <div className="text-[10px] font-semibold text-neutral-400 mb-4 uppercase tracking-widest">Color Palette</div>
                    <div className="flex gap-3">
                        {['bg-[#8B7355]', 'bg-[#556B2F]', 'bg-[#A0522D]', 'bg-[#D2B48C]'].map((color, i) => (
                            <div key={i} className={`h-10 w-10 rounded-full ${color} shadow-sm ring-1 ring-black/5 hover:scale-110 transition-transform duration-300 cursor-pointer`} />
                        ))}
                        <div className="h-10 w-10 rounded-full bg-neutral-50 flex items-center justify-center text-neutral-400 border border-dashed border-neutral-200 hover:border-neutral-300 hover:text-neutral-600 transition-colors cursor-pointer">
                            <span className="text-lg font-light">+</span>
                        </div>
                    </div>
                    <div className="mt-3 text-xs text-neutral-500 font-medium">Earth Tones</div>
                </div>
            </div>
        </Card>
    );
}
