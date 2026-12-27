import { Award, ArrowUpRight, ShieldCheck } from "lucide-react";

interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
  highlight: string;
  credentialId?: string;
  verifyUrl?: string;
  description: string;
}

const certificates: CertificateItem[] = [
  {
    title: "Certificate Course on Artificial Intelligence",
    issuer: "IBM SkillsBuild • ICT Academy",
    date: "Nov 2025",
    highlight: "Grade A+",
    credentialId: "G-2026-G4949-0008",
    verifyUrl: "https://ictacademy.in",
    description:
      "Completed an intensive AI training program under the IBM SkillsBuild in Advanced IT Skills initiative, graduating with Grade A+.",
  },
  {
    title: "TechNova: Igniting Brilliance (Season 3)",
    issuer: "Enterprise System Solutions (ESSPL) • Unstop",
    date: "2025",
    highlight: "Runners Up",
    description:
      "Competed in ESSPL's flagship innovation challenge organized on Unstop, building and presenting practical technical solutions.",
  },
];

const CertificatesSection = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certificates.map((item, idx) => (
            <div key={idx} className="flex flex-col justify-between bg-zinc-900/80 p-6 rounded-xl border border-zinc-800 hover:border-amber-600/60 transition-colors cursor-pointer">
                <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-medium text-zinc-400">
                            {item.issuer} • {item.date}
                        </span>
                        <span className="px-2.5 py-0.5 text-xs font-semibold rounded-md bg-amber-950/70 text-amber-400 border border-amber-800/50">
                            {item.highlight}
                        </span>
                    </div>
                    <h3 className="text-lg font-semibold text-zinc-100 mb-2">
                        {item.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                        {item.description}
                    </p>
                </div>
                {(item.credentialId || item.verifyUrl) && (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-zinc-800/80 text-xs">
                    {item.credentialId && (
                    <span className="flex items-center gap-1.5 text-zinc-500 font-mono">
                        <ShieldCheck className="w-4 h-4 text-amber-600" />
                        ID: {item.credentialId}
                    </span>
                    )}
                    {item.verifyUrl && (
                    <a href={item.verifyUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-amber-500 hover:text-amber-400 font-medium transition-colors ml-auto">
                        Verify Credential
                        <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    )}
                </div>
                )}
            </div>
            ))}
        </div>
    );
};

export default CertificatesSection;
