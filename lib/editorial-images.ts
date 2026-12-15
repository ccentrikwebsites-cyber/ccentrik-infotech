// Each placement has its own generated artwork. Prompts: assets/unique-image-prompts.json.
export const uniqueImage = (name: string) => `/img/unique/${name}.webp`;
export const serviceHeroImages: Record<string, string> = {
  implementation: "service-implementation", "upgrades-and-migration": "service-migration", ams: "service-ams",
  "tm-staff-augmentation": "service-staff", "system-integrations": "service-integrations", "business-digital-transformation": "service-transformation",
};
export const industryCardImages = ["home-retail", "home-energy", "home-chemicals", "home-real-estate", "home-manufacturing"];
export const aiCardImages = ["ai-custom", "ai-joule", "ai-integrations", "ai-cap", "ai-agents", "ai-analytics", "ai-adoption"];
export const storyImages: Record<string, string> = {
  "empowering-real-estate-growth-with-sap-finance-solutions": "finance",
  "we-believe-that-true-growth-goes-hand-in-hand": "growth",
  "dont-let-manual-process-be-your-growth-barrier": "automation",
  "independence-is-our-legacy-innovation-is-our-responsibility": "innovation",
};
