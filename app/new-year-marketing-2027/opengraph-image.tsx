import { ImageResponse } from "next/og";

export const alt = "Brands Essential. Your 2027 marketing team for US$2,500 per month.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#121f36", color: "#fff", padding: "60px 70px", fontFamily: "sans-serif" }}><div style={{ display: "flex", justifyContent: "space-between", fontSize: 23, color: "#ffda80" }}><span>BRANDS ESSENTIAL</span><span>NEW YEAR 2027</span></div><div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.08, letterSpacing: -3, marginTop: 60 }}><span>New year.</span><span>Your own marketing team.</span></div><div style={{ display: "flex", alignItems: "baseline", gap: 16, marginTop: 32 }}><span style={{ fontSize: 65, color: "#ffda80" }}>US$2,500</span><span style={{ fontSize: 28 }}>/ month</span></div><div style={{ fontSize: 23, marginTop: 24, color: "#d7deeb" }}>Month to month. Available until 28 December 2026.</div></div>, size);
}
