"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolInput from "@/components/tools/ToolInput";
import ToolOutput from "@/components/tools/ToolOutput";
import ToolButton from "@/components/tools/ToolButton";

export default function NpmPackageComparator() {
  const [pkg1, setPkg1] = useState("moment");
  const [pkg2, setPkg2] = useState("dayjs");
  const [output, setOutput] = useState("");

  const packages: Record<string, { size: string; downloads: string; bundlephobia: string }> = {
    "moment": { size: "72.4 KB", downloads: "20M/week", bundlephobia: "https://bundlephobia.com/package/moment" },
    "dayjs": { size: "7 KB", downloads: "15M/week", bundlephobia: "https://bundlephobia.com/package/dayjs" },
    "lodash": { size: "69.8 KB", downloads: "50M/week", bundlephobia: "https://bundlephobia.com/package/lodash" },
    "underscore": { size: "28.1 KB", downloads: "5M/week", bundlephobia: "https://bundlephobia.com/package/underscore" },
    "axios": { size: "5.3 KB", downloads: "30M/week", bundlephobia: "https://bundlephobia.com/package/axios" },
    "node-fetch": { size: "3.5 KB", downloads: "25M/week", bundlephobia: "https://bundlephobia.com/package/node-fetch" },
  };

  const compare = () => {
    const a = packages[pkg1] || { size: "Unknown", downloads: "Unknown", bundlephobia: "" };
    const b = packages[pkg2] || { size: "Unknown", downloads: "Unknown", bundlephobia: "" };
    setOutput(`| Metric | ${pkg1} | ${pkg2} |\n|--------|--------|--------|\n| Size | ${a.size} | ${b.size} |\n| Downloads | ${a.downloads} | ${b.downloads} |`);
  };

  return (
    <ToolLayout id="npm-package-comparator">
      <div className="grid grid-cols-2 gap-4">
        <ToolInput value={pkg1} onChange={setPkg1} placeholder="moment" label="Package 1" rows={1} />
        <ToolInput value={pkg2} onChange={setPkg2} placeholder="dayjs" label="Package 2" rows={1} />
      </div>
      <ToolButton onClick={compare}>Compare</ToolButton>
      <ToolOutput value={output} />
    </ToolLayout>
  );
}
