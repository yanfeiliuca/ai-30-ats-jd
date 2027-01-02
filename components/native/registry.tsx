import type { ComponentType } from "react";

import type { Route, SiteConfig } from "../../lib/site-config";

import type { PageContent } from "../../lib/content";

import TemplatePage from './TemplatePage';
import AboutPage from "./AboutPage";
import ComparisonPage from "./ComparisonPage";
import HomePage from "./HomePage";
import ContactPage from "./ContactPage";
import CookiesPage from "./CookiesPage";
import KeywordMatchPage from "./KeywordMatchPage";
import PricingPage from "./PricingPage";
import PrivacyPage from "./PrivacyPage";
import RefundPage from "./RefundPage";
import TermsPage from "./TermsPage";

// AUTO-COMPOSED by the per-route native authoring pass — entries are
// merged per route from each accepted patch; hand edits are overwritten.
// An unregistered route renders the deterministic composition.

export type NativeRouteProps = {
  route: Route;
  content: PageContent;
  config: SiteConfig;
};

export const nativeRoutes: Record<string, ComponentType<NativeRouteProps>> = {
  "/": HomePage,
  "/new-page/": TemplatePage,
  "/about-cover-letter-generator/": AboutPage,
  "/vs-chatgpt/": ComparisonPage,
  "/contact/": ContactPage,
  "/cookies/": CookiesPage,
  "/keyword-match/": KeywordMatchPage,
  "/pricing/": PricingPage,
  "/privacy/": PrivacyPage,
  "/refund/": RefundPage,
  "/terms/": TermsPage,
};

