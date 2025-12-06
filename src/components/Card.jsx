import { motion } from 'framer-motion';

export function Card({ children, className = '', title, icon: Icon, delay = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay, ease: "easeOut" }}
            className={`bg-white rounded-3xl p-6 shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-neutral-100/50 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-shadow duration-500 ${className}`}
        >
            {(title || Icon) && (
                <div className="flex items-center gap-3 mb-6">
                    {Icon && <div className="p-2 bg-neutral-50 rounded-full text-neutral-600"><Icon size={16} strokeWidth={1.5} /></div>}
                    {title && <h3 className="text-xs font-semibold text-neutral-400 uppercase tracking-widest">{title}</h3>}
                </div>
            )}
            {children}
        </motion.div>
    );
}
