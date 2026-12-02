function PageHeader({ title, subtitle, children }) {
    return (
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
                <h1 className="font-display text-3xl md:text-4xl font-bold text-white">{title}</h1>
                {subtitle && <p className="mt-2 text-snow/60">{subtitle}</p>}
                <div className="mt-3 h-1 w-16 rounded-full gradient-brand" />
            </div>
            {children}
        </div>
    );
}

export default PageHeader;