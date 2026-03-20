export default function GradientMesh() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-[hsl(var(--pf-indigo))]/20 blur-[120px] animate-mesh" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[hsl(var(--pf-violet))]/15 blur-[100px] animate-mesh" style={{ animationDelay: '-7s' }} />
            <div className="absolute top-[30%] right-[20%] w-[30%] h-[30%] rounded-full bg-[hsl(var(--pf-sky))]/10 blur-[80px] animate-mesh" style={{ animationDelay: '-13s' }} />
            <div className="absolute inset-0 noise-overlay" />
        </div>
    )
}


