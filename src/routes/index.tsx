import { createFileRoute } from "@tanstack/react-router";

function SiteLanding() {
  return (
    <iframe
      title="CocoX site landing page"
      src="/cocox-landing.html"
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", border: 0 }}
    />
  );
}

export const Route = createFileRoute("/")({
  component: SiteLanding,
});
