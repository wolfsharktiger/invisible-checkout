import { Card } from './Card';
import { Sparkles, Ban } from 'lucide-react';

export function StyleModelCard() {
    return (
        <Card title="Style Model" icon={Sparkles} delay={0.2}>
            <div className="space-y-6">
                <div>
                    <div className="text-[10px] font-semibold text-neutral-400 mb-3 uppercase tracking-widest">Style Tags</div>
                    <div className="flex flex-wrap gap-2">
                        {['Workleisure', 'Minimalist', 'Earthy'].map((tag) => (
                            <span key={tag} className="px-3 py-1.5 bg-neutral-50 text-neutral-600 rounded-full text-xs font-medium border border-neutral-100 hover:bg-neutral-100 transition-colors cursor-default">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="pt-6 border-t border-neutral-50">
                    <div className="flex items-center gap-2 mb-3">
                        <Ban size={14} className="text-rose-400" />
                        <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest">Hard-No</span>
                    </div>
                    <div className="px-3 py-2 bg-rose-50/50 text-rose-700 rounded-lg text-xs font-medium border border-rose-100 inline-block">
                        No large logos
                    </div>
                </div>
            </div>
        </Card>
    );
}
