import { useState, useEffect } from 'react';
import { Activity, ShieldCheck, AlertCircle, Clock, Zap } from 'lucide-react';

export const KrowdOpsPlayback = ({ active }) => {
    const [step, setStep] = useState(0);

    useEffect(() => {
        if (active) {
            const interval = setInterval(() => {
                setStep(s => (s + 1) % 4);
            }, 2000);
            return () => clearInterval(interval);
        }
    }, [active]);

    const steps = [
        { icon: <AlertCircle className="text-amber-500" />, label: "Incident Detected", sub: "Crowd surge at Zone B" },
        { icon: <Zap className="text-blue-500" />, label: "AI Triage", sub: "Priority 1: Urgent Response" },
        { icon: <ShieldCheck className="text-green-500" />, label: "Operator Approved", sub: "Dispatching team 4" },
        { icon: <Activity className="text-primary" />, label: "Pulse Stabilized", sub: "Area cleared in 4.2m" }
    ];

    return (
        <div className="w-full max-w-md space-y-4">
            {steps.map((s, i) => (
                <div
                    key={i}
                    className={`flex items-center gap-4 p-4 rounded-2xl border transition-all duration-500 ${step === i ? 'bg-card border-primary translate-x-4 shadow-lg' : 'bg-secondary/20 border-transparent opacity-40 scale-95'}`}
                >
                    <div className="p-2 rounded-xl bg-background border border-border">
                        {s.icon}
                    </div>
                    <div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-foreground">{s.label}</div>
                        <div className="text-xs text-muted-foreground">{s.sub}</div>
                    </div>
                    {step === i && <Zap className="w-4 h-4 ml-auto text-primary animate-pulse" />}
                </div>
            ))}
        </div>
    );
};
