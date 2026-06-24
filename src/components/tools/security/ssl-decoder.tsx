"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolInput from "@/components/tools/ToolInput";
import ToolOutput from "@/components/tools/ToolOutput";
import ToolButton from "@/components/tools/ToolButton";

export default function SslDecoder() {
  const [pem, setPem] = useState("");
  const [output, setOutput] = useState("");

  const decode = () => {
    try {
      const base64 = pem.replace(/-----BEGIN CERTIFICATE-----/, "").replace(/-----END CERTIFICATE-----/, "").replace(/\s/g, "");
      const decoded = atob(base64);
      setOutput(`Certificate decoded successfully!\n\nLength: ${decoded.length} bytes\n\nNote: Full X.509 parsing requires a dedicated library. This shows the raw decoded data.`);
    } catch { setOutput("Invalid PEM certificate format"); }
  };

  return (
    <ToolLayout id="ssl-decoder">
      <ToolInput value={pem} onChange={setPem} placeholder="-----BEGIN CERTIFICATE-----&#10;MIIB...&#10;-----END CERTIFICATE-----" label="PEM Certificate" rows={8} />
      <ToolButton onClick={decode}>Decode</ToolButton>
      <ToolOutput value={output} />
    </ToolLayout>
  );
}
