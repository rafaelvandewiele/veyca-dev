// ============================================================================
// ICON RESOLVER
// ----------------------------------------------------------------------------
// The site config (src/config/site.ts) stores icons as plain strings (e.g.
// "Github", "Code2") so content editors never need to import React
// components. This file maps those strings to actual lucide-react icons.
//
// To use a new icon: import it below and add it to the `icons` map using
// the exact name you'll reference from src/config/site.ts.
// ============================================================================
import {
  Code2,
  LayoutPanelTop,
  Sparkles,
  Layers,
  FileCode2,
  FileCode,
  Atom,
  Triangle,
  Zap,
  Hexagon,
  GitBranch,
  Github,
  Cloud,
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
  MessageCircle,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Mail,
  MapPin,
  Phone,
  ExternalLink,
  type LucideIcon,
} from "lucide-react";

export const icons: Record<string, LucideIcon> = {
  Code2,
  LayoutPanelTop,
  Sparkles,
  Layers,
  FileCode2,
  FileCode,
  Atom,
  Triangle,
  Zap,
  Hexagon,
  GitBranch,
  Github,
  Cloud,
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
  MessageCircle,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Mail,
  MapPin,
  Phone,
  ExternalLink,
};

/** Resolve an icon name from config into a component, with a safe fallback. */
export function getIcon(name: string): LucideIcon {
  return icons[name] ?? Code2;
}
