"use client";
import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolInput from "@/components/tools/ToolInput";
import ToolButton from "@/components/tools/ToolButton";

export default function PalindromeChecker() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<{ isPalindrome: boolean; cleaned: string } | null>(null);

  const check = () => {
    const cleaned = input.toLowerCase().replace(/[^a-z0-9]/g, "");
    const reversed = cleaned.split("").reverse().join("");
    setResult({ isPalindrome: cleaned === reversed, cleaned });
  };

  return (
    <ToolLayout id="palindrome-checker">
      <ToolInput value={input} onChange={setInput} placeholder="Enter text to check..." label="Input" rows={3} />
      <ToolButton onClick={check}>Check</ToolButton>
      {result && (
        <div className="p-4 bg-secondary/50 border border-border rounded-lg">
          <p className={`text-lg font-bold font-poppins ${result.isPalindrome ? "text-green-500" : "text-red-500"}`}>
            {result.isPalindrome ? "✓ Palindrome!" : "✗ Not a palindrome"}
          </p>
          <p className="text-xs text-muted-foreground mt-1 font-mono">Cleaned: "{result.cleaned}"</p>
        </div>
      )}
    </ToolLayout>
  );
}
