import { Card } from './Card';
import { Calendar, Plane } from 'lucide-react';

export function ContextCard() {
    return (
        <Card title="Context & Life Events" icon={Calendar} delay={0.3}>
            <div className="space-y-6">
                <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-neutral-50/30 rounded-xl border border-neutral-50 hover:bg-neutral-50 transition-colors">
                        <div className="p-2 bg-white rounded-lg shadow-sm text-sky-600">
                            <Plane size={16} strokeWidth={1.5} />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-neutral-900">Trip to Tokyo</div>
                            <div className="text-xs text-neutral-500 mt-0.5">March 12–18</div>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 bg-neutral-50/30 rounded-xl border border-neutral-50 hover:bg-neutral-50 transition-colors">
                        <div className="p-2 bg-white rounded-lg shadow-sm text-pink-500 flex items-center justify-center">
                            <div className="w-2 h-2 rounded-full border-[1.5px] border-current" />
                        </div>
                        <div>
                            <div className="text-sm font-medium text-neutral-900">Spring wedding</div>
                            <div className="text-xs text-neutral-500 mt-0.5">May</div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                    <span className="text-xs font-medium text-neutral-600">Training Mode</span>
                    <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-neutral-900 transition-colors cursor-pointer">
                        <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition shadow-sm" />
                    </div>
                </div>
            </div>
        </Card>
    );
}
