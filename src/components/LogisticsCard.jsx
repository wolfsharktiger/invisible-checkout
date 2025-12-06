import { Card } from './Card';
import { CreditCard, MapPin, Truck, Gift } from 'lucide-react';

export function LogisticsCard() {
    return (
        <Card title="Logistics & Payments" icon={CreditCard} delay={0.4}>
            <div className="space-y-6">
                <div className="space-y-4">
                    <div className="flex items-start gap-3">
                        <MapPin size={16} className="text-neutral-400 mt-0.5" strokeWidth={1.5} />
                        <div>
                            <div className="text-xs font-medium text-neutral-900">221B Ninth Street</div>
                            <div className="text-[10px] text-neutral-400 uppercase tracking-wide mt-1">Default Address</div>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <CreditCard size={16} className="text-neutral-400 mt-0.5" strokeWidth={1.5} />
                        <div>
                            <div className="text-xs font-medium text-neutral-900">Amex Gold •••• 4002</div>
                            <div className="text-[10px] text-neutral-400 uppercase tracking-wide mt-1">Default Card</div>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <Gift size={16} className="text-neutral-400 mt-0.5" strokeWidth={1.5} />
                        <div>
                            <div className="text-xs font-medium text-neutral-900">Optimize for points</div>
                            <div className="text-[10px] text-neutral-400 uppercase tracking-wide mt-1">Rewards</div>
                        </div>
                    </div>
                </div>

                <div className="pt-6 border-t border-neutral-50">
                    <div className="flex justify-between items-center mb-3">
                        <div className="flex items-center gap-2">
                            <Truck size={14} className="text-neutral-400" />
                            <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest">Shipping</span>
                        </div>
                        <span className="text-xs font-medium text-neutral-900">Balanced</span>
                    </div>
                    <div className="relative h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                        <div className="absolute top-0 left-0 h-full w-1/2 bg-neutral-800 rounded-full" />
                    </div>
                    <div className="flex justify-between text-[10px] text-neutral-400 mt-2 font-medium">
                        <span>Fast</span>
                        <span>Eco</span>
                    </div>
                </div>
            </div>
        </Card>
    );
}
