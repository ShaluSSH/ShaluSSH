/**
 * Manifest validation, re-exported from the SDK.
 *
 * The contract lives in @termix-ssh/plugin-sdk/manifest so the server, the
 * authoring script and plugin authors all read the same rules. This file used
 * to carry its own copy of the enums and validators, which meant three places
 * had to be edited together and quietly drifted when they were not.
 */

export {
  validateManifest,
  parseManifest,
  SUPPORTED_PLUGIN_API_VERSION,
  PLUGIN_API_VERSION,
  isApiCompatible,
  isTermixCompatible,
  SYSTEM_ROLE_NAMES,
  RESERVED_PERMISSION_PREFIXES,
  qualifyPermission,
  youtubeVideoId,
  pluginFeatures,
  pluginDocsUrl,
  pluginEnvVars,
  validateThemeCss,
} from "@termix-ssh/plugin-sdk/manifest";

export type {
  PluginManifest,
  PluginEnvVar,
  PluginAuthor,
  PluginEngine,
  PluginContributions,
  PluginTabContribution,
  PluginActionContribution,
  PluginActionSlot,
  PluginPermissionContribution,
  SystemRoleName,
  PluginServiceProvide,
  PluginServiceRequire,
  PluginSecretProvide,
  PluginSecretRequire,
  HostCapabilityContribution,
  ActionContributionKind,
  ParsedManifest,
} from "@termix-ssh/plugin-sdk/manifest";

export type {
  Capability,
  CapabilityInfo,
  CapabilityRisk,
} from "@termix-ssh/plugin-sdk/capabilities";

const SHALUSSH_ENGINE_BASE_VERSION = "26.12.1";

/**
 * ShaluSSH 26.1.x / 26.2.x / 26.16.x is forked from Termix 26.12.1; map it
 * to that engine baseline when evaluating plugin `engine.termix` compatibility ranges.
 */
export function resolveEngineCoreVersion(version: string | null): string | null {
  if (!version) return null;
  return /^26\.(1|2|16)\./.test(version) ? SHALUSSH_ENGINE_BASE_VERSION : version;
}
