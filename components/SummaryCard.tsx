type SummaryCardProps = {
  title: string;
  value: string | number;
  subtitle: string;
};

export default function SummaryCard({ title, value, subtitle }: SummaryCardProps) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow">
      <p className="text-sm text-slate-500">{title}</p>
      <h3 className="mt-3 text-3xl font-bold text-slate-800">{value}</h3>
      <p className="mt-2 text-slate-600">{subtitle}</p>
    </div>
  );
}