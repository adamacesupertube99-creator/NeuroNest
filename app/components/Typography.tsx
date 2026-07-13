export function PageTitle({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="text-5xl md:text-6xl font-bold text-[#1F2937]">
      {children}
    </h1>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-4xl font-bold text-[#1F2937]">
      {children}
    </h2>
  );
}

export function Subtitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xl text-gray-600 leading-relaxed">
      {children}
    </p>
  );
}

