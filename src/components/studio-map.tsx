import { studio } from "@/data/studio";

export function StudioMap({ className }: { className?: string }) {
  return (
    <iframe
      title="Map showing the Mahapragya Architects studio in Shivajinagar, Pune"
      src={studio.mapEmbedUrl}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className={className}
    />
  );
}
