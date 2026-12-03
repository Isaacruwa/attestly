import RelatedLinks from "@/components/RelatedLinks";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/pageMetadata";
import Link from "next/link";

export const metadata: Metadata = buildMetadata({
  title: "AI Agent Compliance Under the EU AI Act: What Applies",
  description:
    "What the EU AI Act requires for AI agents: how to classify your agent, which high-risk duties apply, why agents are harder to document, and how to prepare.",
  path: "/guides/ai-agent-compliance-eu-ai-act",
});

export default function GuideAiAgentCompliance() {
  return (
    <main style={{ maxWidth: 680, margin: "0 auto", padding: "48px 24px 80px" }}>
      <p style={{ fontSize: 13, marginBottom: 24 }}>
        <Link href="/guides" style={{ color: "var(--color-ink-muted)" }}>← Guides</Link>
      </p>
      <div className="trust-strip" style={{ marginBottom: 28 }}>
        This is general information, not legal advice. Application dates and details have changed more than once,
        so verify current requirements with a qualified professional before making compliance decisions.
      </div>

      <p className="section__eyebrow">Guide</p>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: 28, marginBottom: 20, lineHeight: 1.3 }}>
        AI agent compliance under the EU AI Act: what actually applies
      </h1>

      <div style={{ fontSize: 15.5, lineHeight: 1.75, color: "var(--color-ink)" }}>
        <p style={p}>
          &quot;AI agent compliance&quot; is a search term people use, not a legal category. The EU AI Act regulates
          AI systems, and an agent that plans steps, calls tools and acts on its own is an AI system like any
          other. What changes with agents is how hard the obligations are to meet, because the system&apos;s
          behavior is assembled at run time from model calls, tools and decisions. This guide walks through
          what applies, in order.
        </p>

        <h2 style={h2}>Step 1: work out whether your agent is high-risk</h2>
        <p style={p}>
          Most obligations discussed below apply to high-risk systems. An agent is high-risk when its purpose
          falls into one of the Annex III areas, such as employment, education, credit scoring, essential
          services or law enforcement, or when it is a safety component of a regulated product. The same
          underlying agent can be high-risk in one deployment and not in another, because the test is the use
          case. See <Link href="/guides/high-risk-ai-examples" style={{ color: "var(--color-primary)" }}>high-risk AI examples</Link> for worked examples, or run the <Link href="/eu-ai-act-risk-checker" style={{ color: "var(--color-primary)" }}>free risk checker</Link> for a directional answer.
        </p>

        <h2 style={h2}>Step 2: know which duties apply to a high-risk agent</h2>
        <p style={p}>The main provider duties for high-risk systems, and what each means for an agent:</p>
        <ul style={{ ...p, paddingLeft: 20 }}>
          <li style={{ marginBottom: 10 }}><strong>Risk management (Article 9).</strong> A documented, continuing process to identify and reduce risks. For an agent, include risks from tool use, such as an action taken on the wrong record.</li>
          <li style={{ marginBottom: 10 }}><strong>Data governance (Article 10).</strong> Rules for the data used to train, validate and test the system. If you build on a third-party model, document what you can and say what you cannot.</li>
          <li style={{ marginBottom: 10 }}><strong>Technical documentation (Article 11).</strong> The structured file described in <Link href="/guides/eu-ai-act-annex-iv-explained" style={{ color: "var(--color-primary)" }}>Annex IV</Link>, kept up to date.</li>
          <li style={{ marginBottom: 10 }}><strong>Record-keeping (Article 12).</strong> Automatic event logging over the system&apos;s lifetime. This is where agents differ most, and it is covered in <Link href="/guides/eu-ai-act-article-12-logging" style={{ color: "var(--color-primary)" }}>the Article 12 guide</Link>.</li>
          <li style={{ marginBottom: 10 }}><strong>Transparency to deployers (Article 13).</strong> Clear instructions for the people who use the agent, including its limits.</li>
          <li style={{ marginBottom: 10 }}><strong>Human oversight (Article 14).</strong> Design so that people can understand, monitor and intervene. For an agent, that means real approval points and a working way to stop it.</li>
          <li style={{ marginBottom: 10 }}><strong>Accuracy, robustness and cybersecurity (Article 15).</strong> Including resilience to errors and to attempts to manipulate the system.</li>
          <li style={{ marginBottom: 10 }}><strong>Post-market monitoring (Article 72).</strong> Collecting and reviewing performance data after release, as in <Link href="/guides/ai-act-article-72-monitoring" style={{ color: "var(--color-primary)" }}>the Article 72 guide</Link>.</li>
        </ul>

        <h2 style={h2}>Why agents are harder than single-model systems</h2>
        <ul style={{ ...p, paddingLeft: 20 }}>
          <li style={{ marginBottom: 10 }}><strong>Behavior is not fixed.</strong> The same request can lead to different tool calls on different runs, so a static description of the system is not enough.</li>
          <li style={{ marginBottom: 10 }}><strong>Many components.</strong> Models, prompts, tools, memory and external APIs each change on their own schedule, and each change can alter behavior.</li>
          <li style={{ marginBottom: 10 }}><strong>Actions have side effects.</strong> An agent can change records or send messages, so oversight has to happen before the action, not after.</li>
          <li style={{ marginBottom: 10 }}><strong>Evidence is spread out.</strong> The proof of what happened sits across traces, logs and review tools unless you deliberately bring it together.</li>
        </ul>

        <h2 style={h2}>What good agent compliance looks like in practice</h2>
        <p style={p}>
          Teams that handle this well treat compliance records as a by-product of running the agent, not a
          separate project. Concretely:
        </p>
        <ul style={{ ...p, paddingLeft: 20 }}>
          <li style={{ marginBottom: 10 }}>Capture a trace of every run: model and version, prompts, tool calls with arguments and results, errors and retries.</li>
          <li style={{ marginBottom: 10 }}>Record every human approval, override or escalation with who did it and when.</li>
          <li style={{ marginBottom: 10 }}>Log configuration changes, so a change in behavior can be tied to a change you made.</li>
          <li style={{ marginBottom: 10 }}>Keep logs tamper-evident, so a reviewer can trust they were not edited afterwards.</li>
          <li style={{ marginBottom: 10 }}>Map that evidence to the documentation sections, and have a named person review the result.</li>
        </ul>

        <h2 style={h2}>If you build on a third-party model</h2>
        <p style={p}>
          Providers of general-purpose AI models have their own obligations under the Act. Using such a model
          does not pass your duties as the provider or deployer of the agent to them. You still need
          documentation, logging and oversight for your own system, and you should keep the information the
          model provider gives you as part of your records.
        </p>

        <h2 style={h2}>If your agent is not high-risk</h2>
        <p style={p}>
          Lighter duties can still apply. Systems that interact directly with people generally need to make
          clear that the person is dealing with an AI, and some AI-generated content must be labelled. Good
          logging and documentation are still sensible even where the law does not require them, because
          customers increasingly ask for them. Check the specific rules for your case with a professional.
        </p>

        <h2 style={h2}>A short starting checklist</h2>
        <ul style={{ ...p, paddingLeft: 20 }}>
          <li style={{ marginBottom: 10 }}>Classify the use case and write down the reasoning.</li>
          <li style={{ marginBottom: 10 }}>Start collecting traces and approvals now, before you need them.</li>
          <li style={{ marginBottom: 10 }}>Draft the documentation sections from that evidence.</li>
          <li style={{ marginBottom: 10 }}>Assign a reviewer for every section.</li>
          <li style={{ marginBottom: 10 }}>Set a review date, and review again after any significant change.</li>
        </ul>

        <p style={p}>
          Attestly turns agent traces from OpenTelemetry, LangSmith, AgentOps and MCP into draft Annex IV
          documentation, with a person reviewing every section before it is relied on. See <Link href="/why-traces-over-scans" style={{ color: "var(--color-primary)" }}>why traces beat scans</Link> for why
          traces make better evidence than scans. If you want to show your progress publicly, read about <Link href="/guides/compliance-trust-center" style={{ color: "var(--color-primary)" }}>building a compliance trust center</Link>.
        </p>

        <div style={{ marginTop: 36, padding: 24, background: "var(--color-primary-tint)", border: "1px solid var(--color-line)", borderRadius: 8 }}>
          <p style={{ fontWeight: 600, fontSize: 15.5, marginBottom: 6 }}>Not sure if your agent is high-risk?</p>
          <p style={{ fontSize: 13.5, color: "var(--color-ink-muted)", marginBottom: 14 }}>
            Run the free EU AI Act risk checker. No signup required.
          </p>
          <Link href="/eu-ai-act-risk-checker" className="btn-primary" style={{ border: "none", display: "inline-flex" }}>
            Check now →
          </Link>
        </div>
      </div>
      <RelatedLinks current="/guides/ai-agent-compliance-eu-ai-act" />
    </main>
  );
}

const h2: React.CSSProperties = { fontFamily: "var(--font-display)", fontSize: 19, marginTop: 28, marginBottom: 10 };
const p: React.CSSProperties = { marginBottom: 16 };
