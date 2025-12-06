import { Card } from './Card';
import { ShieldCheck, Wallet } from 'lucide-react';

export function AutonomyCard() {
    return (
        <Card title="Autonomy Settings" icon={ShieldCheck} delay={0.5}>
            <div className="space-y-6">
                <div className="p-4 bg-neutral-900 rounded-2xl text-white shadow-lg shadow-neutral-900/10">
                    <div className="text-[10px] text-neutral-400 mb-1 uppercase tracking-widest">Purchase Autonomy</div>
                    <div className="font-medium text-sm">Ask me before buying</div>
                </div>

                <div>
                    <div className="flex justify-between items-center mb-3">
                        <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest">Return Tolerance</span>
                        <span className="text-xs font-medium text-neutral-900">Low</span>
                    </div>
                    <div className="relative h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                        <div className="absolute top-0 left-0 h-full w-[20%] bg-neutral-800 rounded-full" />
                    </div>
                    <div className="flex justify-between text-[10px] text-neutral-400 mt-2 font-medium">
                        <span>Avoid</span>
                        <span>Comfortable</span>
                    </div>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-neutral-50">
                    <div className="p-2 bg-neutral-50 rounded-full text-neutral-400">
                        <Wallet size={16} strokeWidth={1.5} />
                    </div>
                    <div>
                        <div className="text-xs font-medium text-neutral-900">Conservative</div>
                        <div className="text-[10px] text-neutral-400 uppercase tracking-wide">Budget Vibe</div>
                    </div>
                </div>
            </div>
        </Card>
    );
}
