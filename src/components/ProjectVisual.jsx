import { motion, useReducedMotion } from "framer-motion";

// Line diagrams drawn in code, keyed by project category. They draw themselves
// from left to right when they come into view. Solid accent = the main path.
const ease = [0.4, 0, 0.2, 1];
const after = (x) => 0.1 + (x / 360) * 0.9;
const drawn = (x) => ({
  off: { pathLength: 0, opacity: 0 },
  on: { pathLength: 1, opacity: 1, transition: { duration: 0.55, delay: after(x), ease, opacity: { duration: 0.01, delay: after(x) } } },
});
const faded = (x) => ({ off: { opacity: 0 }, on: { opacity: 1, transition: { duration: 0.4, delay: after(x) + 0.15 } } });

const Node = ({ x, y, w = 64, h = 28, label }) => (
  <g>
    <motion.rect variants={drawn(x)} x={x} y={y} width={w} height={h} rx="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
    <motion.text variants={faded(x)} x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" fontSize="12" fontFamily="JetBrains Mono, monospace" fill="rgb(var(--ink))">
      {label}
    </motion.text>
  </g>
);
const Line = ({ d, accent }) => {
  const x = Number(d.match(/^M(\d+)/)[1]);
  return accent ? (
    <motion.path variants={drawn(x)} d={d} fill="none" stroke="rgb(var(--accent))" strokeWidth="1.5" />
  ) : (
    <motion.path variants={faded(x)} d={d} fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
  );
};

const diagrams = {
  "Distributed Systems": {
    label: "Jobs go from an outbox through RabbitMQ to a worker. Failures are retried or dead-lettered, and a dashboard shows progress.",
    art: (
      <>
        <Node x={4} y={66} label="Outbox" w={58} />
        <Node x={92} y={66} label="RabbitMQ" w={72} />
        <Node x={196} y={66} label="Worker" w={58} />
        <Node x={98} y={118} label="Retry" w={60} />
        <Node x={270} y={22} label="Dashboard" w={86} />
        <Node x={270} y={110} label="Dead letter" w={86} />
        <Line d="M62 80 H92" accent />
        <Line d="M164 80 H196" accent />
        <Line d="M254 80 C270 80 254 36 270 36" accent />
        <Line d="M254 80 C270 80 254 124 270 124" />
        <Line d="M218 94 C218 126 196 132 158 132" />
        <Line d="M128 118 V94" />
      </>
    ),
  },
  Recruitment: {
    label: "Candidates apply to a job, are reviewed and interviewed, and receive an offer.",
    art: (
      <>
        <Node x={4} y={66} label="Candidate" w={74} />
        <Node x={112} y={22} label="Job" w={54} />
        <Node x={112} y={66} label="Apply" w={54} />
        <Node x={112} y={110} label="Review" w={54} />
        <Node x={200} y={66} label="Interview" w={74} />
        <Node x={306} y={66} label="Offer" w={50} />
        <Line d="M78 80 H112" accent />
        <Line d="M78 80 C96 80 96 36 112 36" />
        <Line d="M139 94 V110" />
        <Line d="M166 80 H200" accent />
        <Line d="M166 124 C186 124 184 80 200 80" />
        <Line d="M274 80 H306" accent />
      </>
    ),
  },
  Finance: {
    label: "A receipt is read and becomes a transaction, which counts towards the budget and its alerts.",
    art: (
      <>
        <Node x={4} y={66} label="Receipt" w={62} />
        <Node x={98} y={66} label="Scan" w={48} />
        <Node x={180} y={22} label="Transaction" w={90} />
        <Node x={180} y={110} label="Budget" w={90} />
        <Node x={304} y={66} label="Alert" w={52} />
        <Line d="M66 80 H98" accent />
        <Line d="M146 80 C166 80 160 36 180 36" accent />
        <Line d="M225 50 V110" accent />
        <Line d="M270 124 C292 124 284 80 304 80" />
      </>
    ),
  },
  "Real Estate": {
    label: "Property listings, chat and images served by one API.",
    art: (
      <>
        <motion.path variants={drawn(10)} d="M20 122 V72 L66 38 L112 72 V122 Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <motion.path variants={drawn(50)} d="M50 122 V94 H82 V122" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <Node x={168} y={26} label="Listings" w={70} />
        <Node x={168} y={74} label="Chat" w={70} />
        <Node x={168} y={122} label="Images" w={70} />
        <Node x={296} y={74} label="API" w={50} />
        <Line d="M112 88 H168" accent />
        <Line d="M238 40 C272 40 264 88 296 88" />
        <Line d="M238 88 H296" accent />
        <Line d="M238 136 C272 136 264 88 296 88" />
      </>
    ),
  },
  Systems: {
    label: "Each agent has its own queue on disk and sends over mutual TLS to a central store.",
    art: (
      <>
        <Node x={4} y={30} label="Agent" w={52} />
        <Node x={84} y={30} label="Queue" w={52} />
        <Node x={4} y={102} label="Agent" w={52} />
        <Node x={84} y={102} label="Queue" w={52} />
        <Node x={186} y={66} label="mTLS" w={52} />
        <Node x={286} y={66} label="Store" w={66} />
        <Line d="M56 44 H84" accent />
        <Line d="M56 116 H84" accent />
        <Line d="M136 44 C164 44 160 80 186 80" accent />
        <Line d="M136 116 C164 116 160 80 186 80" accent />
        <Line d="M238 80 H286" accent />
      </>
    ),
  },
  AI: {
    label: "A client calls the gateway, which calls OpenAI today; other providers are planned.",
    art: (
      <>
        <Node x={4} y={66} label="Client" w={60} />
        <Node x={108} y={66} label="Gateway" w={72} />
        <Node x={246} y={22} label="OpenAI" w={104} />
        <Node x={246} y={66} label="Anthropic*" w={104} />
        <Node x={246} y={110} label="Others*" w={104} />
        <Line d="M64 80 H108" accent />
        <Line d="M180 80 C216 80 212 36 246 36" accent />
        <Line d="M180 80 H246" />
        <Line d="M180 80 C216 80 212 124 246 124" />
      </>
    ),
    note: "* planned",
  },
};

const ProjectVisual = ({ category }) => {
  const reduce = useReducedMotion();
  const { label, art, note } = diagrams[category] || diagrams.Systems;
  return (
    <figure>
      <motion.svg
        viewBox="0 8 360 146"
        role="img"
        aria-label={label}
        className="h-auto w-full text-muted"
        initial={reduce ? false : "off"}
        whileInView="on"
        viewport={{ once: true, amount: 0.5 }}
      >
        {art}
      </motion.svg>
      {note && <figcaption className="mt-1 text-right font-mono text-[11px] text-muted">{note}</figcaption>}
    </figure>
  );
};

export default ProjectVisual;
