export type LaunchPhase = "pre-launch" | "soft-launch" | "full-launch";

type NavigationItem = {
  label: string;
  href: string;
};

// -----------------------------------------
// LAUNCH PHASE
// -----------------------------------------

export const launchPhase: LaunchPhase = "soft-launch";

// -----------------------------------------
// LAUNCH CONFIGURATION
// -----------------------------------------

const launchConfigurations = {
  "pre-launch": {
    showAbout: false,
    showMap: false,
    showExplore: false,
    showContributions: false,
  },

  "soft-launch": {
    showAbout: true,
    showMap: false,
    showExplore: false,
    showContributions: true,
  },

  "full-launch": {
    showAbout: true,
    showMap: true,
    showExplore: true,
    showContributions: true,
  },
};

export const siteConfig = launchConfigurations[launchPhase];

// -----------------------------------------
// EDITORIAL NAVIGATION
// -----------------------------------------

export function getSiteNavigation(): NavigationItem[] {
  const navigation: NavigationItem[] = [];

  if (siteConfig.showMap) {
    navigation.push({ label: "Map", href: "/" });
  } else {
    navigation.push({ label: "Home", href: "/" });
  }

  if (siteConfig.showExplore) {
    navigation.push({ label: "Explore", href: "/explore" });
  }

  if (siteConfig.showAbout) {
    navigation.push({ label: "About", href: "/about" });
  }

  return navigation;
}