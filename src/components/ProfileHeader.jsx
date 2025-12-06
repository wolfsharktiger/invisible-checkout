import { motion } from 'framer-motion';

export function ProfileHeader() {
    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex items-center justify-between mb-12"
        >
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neutral-100 to-neutral-200 flex items-center justify-center shadow-inner ring-1 ring-black/5">
                    <div className="w-6 h-6 rounded-full bg-white shadow-sm" />
                </div>
                <div>
                    <h1 className="text-xl font-medium text-neutral-900 tracking-tight">Your Shopper Profile</h1>
                    <p className="text-sm text-neutral-500 font-light">AI Agent Active</p>
                </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-neutral-100 shadow-sm">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest">Online</span>
            </div>
        </motion.div>
    );
}
