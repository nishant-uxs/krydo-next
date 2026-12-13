import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/theme-toggle";
import { motion } from "framer-motion";
import { Shield, ArrowLeft, ExternalLink, Github } from "lucide-react";
import { SiStellar } from "react-icons/si";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
};

const contracts = [
  {
    name: "KrydoAuthority",
    role: "Issuer whitelist",
    id: "CDBYAPYW34OCTNMTT3H75XLC2JRA7HD4ULA5YVJ75SISM67GPCD6FNK2",
    invocations: 2,
    events: 1,
  },
  {
    name: "KrydoCredentials",
    role: "Credential hashes and revocation",
    id: "CD7PFDNVL2V4SO4WQWP225CJRYV24GIGM3ZALS2WHIEM6UINQK7KJCOV",
    invocations: 8,
    events: 7,
  },
  {
    name: "KrydoAudit",
    role: "Off-chain event anchors",
    id: "CALAZRCMK2POSKYEXA7LB3SPIBU5555SD5LX53LHC2YYCSZMYEQVXJSX",
    invocations: 6,
    events: 5,
  },
];

export default function ScfPage() {
  return (
    <div className="min-h-[100dvh] max-w-[100vw] overflow-x-hidden bg-background text-foreground relative stellar-space-bg grid-bg-overlay">
      <div className="absolute top-[12%] left-[8%] w-72 h-72 rounded-full bg-primary/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[5%] w-96 h-96 rounded-full bg-sky-500/10 blur-[120px] pointer-events-none" />

      <header className="sticky top-0 z-40 border-b border-white/5 bg-background/55 backdrop-blur-xl">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3 px-4 sm:px-6 py-3">
          <Link href="/" className="flex items-center gap-2 min-w-0 rounded-md outline-none hover:opacity-90">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
              <Shield className="h-4 w-4 text-primary" />
            </div>
            <span className="font-serif font-bold text-lg truncate">Krydo</span>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button asChild variant="ghost" size="sm" className="rounded-full hidden sm:inline-flex">
              <Link href="/">
                <ArrowLeft className="w-4 h-4 mr-1.5" />
                Home
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
        <motion.section initial="initial" animate="animate" variants={fadeUp} className="space-y-4">
          <Badge
            variant="secondary"
            className="py-1.5 px-3 bg-primary/10 text-primary border border-primary/20 rounded-full font-serif text-xs"
          >
            <SiStellar className="w-3 h-3 mr-1.5 inline" />
            Stellar Community Fund
          </Badge>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">
            Krydo on Stellar
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Krydo lets a verifier check a financial or identity predicate without receiving the
            underlying document or raw value. Issuers write credential hashes to Soroban contracts.
            Holders prove the predicate with a zero-knowledge proof.
          </p>
        </motion.section>

        <motion.section
          initial="initial"
          animate="animate"
          variants={fadeUp}
          className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8 space-y-3"
        >
          <h2 className="font-serif text-2xl font-bold">Why this belongs on Stellar</h2>
          <p className="text-muted-foreground leading-relaxed">
            Soroban stores issuer authorization, credential hashes, revocation, and audit anchors.
            Personal data stays off-chain. Sign-In with Stellar binds the session to a wallet, and
            Freighter plus Stellar Wallets Kit are the connect path. The current deployment is
            Stellar testnet.
          </p>
        </motion.section>

        <motion.section initial="initial" animate="animate" variants={fadeUp} className="space-y-4">
          <h2 className="font-serif text-2xl font-bold">Testnet contracts</h2>
          <p className="text-sm text-muted-foreground">
            Invocation and event counts are from Stellar Expert on 13 December 2026. They show a
            deployed testnet system, not production user volume.
          </p>
          <ul className="space-y-3">
            {contracts.map((contract) => (
              <li key={contract.id} className="rounded-xl border border-white/10 bg-background/40 p-4 space-y-2">
                <p className="font-semibold text-foreground">{contract.name}</p>
                <p className="text-sm text-muted-foreground">{contract.role}</p>
                <p className="text-xs break-all text-muted-foreground">{contract.id}</p>
                <p className="text-sm text-muted-foreground">
                  {contract.invocations} invocations · {contract.events} events
                </p>
                <a
                  className="text-primary inline-flex items-center gap-1 text-sm hover:underline"
                  href={`https://stellar.expert/explorer/testnet/contract/${contract.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open on stellar.expert <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            ))}
          </ul>
          <a
            className="text-primary inline-flex items-center gap-1 text-sm hover:underline"
            href="/scf-evidence.json"
          >
            Machine-readable evidence
          </a>
        </motion.section>

        <motion.section initial="initial" animate="animate" variants={fadeUp} className="space-y-3">
          <h2 className="font-serif text-2xl font-bold">What can be checked today</h2>
          <ul className="list-disc pl-5 text-muted-foreground space-y-2">
            <li>Live product at krydo.in, with a public verifier at /verify</li>
            <li>Founders Nishant Agarwal and Adarsh Agrahari, listed on /about</li>
            <li>MIT-licensed source at github.com/nishant-uxs/krydo-next</li>
            <li>Honorable Mention, Rise In 21-Day Stellar Sprint Delhi</li>
            <li>Rank 4, Smart India Hackathon 2026 internal round at Bennett University</li>
          </ul>
        </motion.section>

        <motion.section initial="initial" animate="animate" variants={fadeUp} className="space-y-3">
          <h2 className="font-serif text-2xl font-bold">Award plan</h2>
          <p className="text-muted-foreground leading-relaxed">
            The proposed Build path is client-side proving and durable session storage, then a
            monitored testnet pilot, then mainnet deployment of the three contracts with root
            authority moved off the single deployer key. The contracts stay MIT-licensed and public.
          </p>
        </motion.section>

        <motion.div initial="initial" animate="animate" variants={fadeUp} className="flex flex-wrap gap-3 pt-2">
          <Button asChild className="rounded-full">
            <Link href="/verify">Open verifier</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full">
            <Link href="/about">About Krydo</Link>
          </Button>
          <Button asChild variant="ghost" className="rounded-full">
            <a href="https://github.com/nishant-uxs/krydo-next" target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4 mr-1.5" />
              GitHub
            </a>
          </Button>
        </motion.div>
      </main>

      <footer className="relative z-10 border-t border-white/5 py-8 text-center text-xs text-muted-foreground">
        © 2026 Krydo · Built on Stellar Soroban ·{" "}
        <a href="https://www.krydo.in" className="text-primary hover:underline">
          www.krydo.in
        </a>
      </footer>
    </div>
  );
}
