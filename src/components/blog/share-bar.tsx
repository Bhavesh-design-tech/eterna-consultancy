"use client";

import { useState } from "react";
import Image from "next/image";

const shareNetworks = [
  {
    name: "LinkedIn",
    icon: "/icons/blog/linkedin.svg",
    url: (url: string) => `https://www.linkedin.com/sharer/sharer.php?url=${url}`,
  },
  {
    name: "X",
    icon: "/icons/blog/x-social.svg",
    url: (url: string) => `https://twitter.com/intent/tweet?url=${url}`,
  },
  {
    name: "Facebook",
    icon: "/icons/blog/facebook.svg",
    url: (url: string) => `https://www.facebook.com/sharer/sharer.php?u=${url}`,
  },
];

function ShareIcon({ src }: { src: string }) {
  // Unoptimized: keeps the SVG's exact stroke color.
  return <Image src={src} alt="" aria-hidden="true" width={18} height={18} unoptimized />;
}

export function ShareBar() {
  const [copied, setCopied] = useState(false);

  function openShare(buildUrl: (url: string) => string) {
    const url = encodeURIComponent(window.location.href);
    window.open(buildUrl(url), "_blank", "noopener,noreferrer,width=600,height=500");
  }

  async function copyLink() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const buttonClass =
    "flex h-10 w-10 items-center justify-center rounded-full border border-[var(--eterna-border)] bg-white transition-colors hover:bg-[#e8f1fd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--eterna-navy)]";

  return (
    <div className="flex items-center gap-3">
      {shareNetworks.map((network) => (
        <button
          key={network.name}
          type="button"
          aria-label={`Share on ${network.name}`}
          onClick={() => openShare(network.url)}
          className={buttonClass}
        >
          <ShareIcon src={network.icon} />
        </button>
      ))}
      <button type="button" aria-label="Copy link" onClick={copyLink} className={buttonClass}>
        <ShareIcon src="/icons/blog/link.svg" />
      </button>
      <span aria-live="polite" className="text-xs font-semibold text-[var(--eterna-blue)]">
        {copied ? "Copied!" : ""}
      </span>
    </div>
  );
}
