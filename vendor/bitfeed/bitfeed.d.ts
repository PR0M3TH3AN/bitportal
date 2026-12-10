/* BitFeed 0.12.0: type declarations for bitfeed.js (@bitfeed/core). MIT license. */

declare namespace __version {
  /**
   * The engine version is part of BitFeed's determinism contract (§44): the same
   * candidates, recipe, context, provider results, and seed reproduce a result
   * only for a given engine version. It is stamped into every result and receipt
   * so a stored feed can be told apart from one a later engine would produce.
   *
   * Bump this whenever composition semantics change — ordering, mixing,
   * constraint application, tiebreaks — even if no public type changes.
   */
  export const ENGINE_VERSION = "0.4.2";
  /** The recipe schema BitFeed Core understands (§23). */
  export const RECIPE_SPEC = "bitfeed/1";
}

declare namespace __types {
  /**
   * The BitFeed object model (spec §7–§21, §69).
   *
   * Everything here is deliberately content-agnostic. Core never inspects
   * `candidate.value`; only providers registered by the host application do
   * (§80). If a type in this file starts describing what a *post*, a *video*, or
   * a *product* is, it belongs in an adapter instead.
   */
  /** §7.1 — an object eligible for composition. */
  export interface BitFeedCandidate<T = unknown> {
      id: string;
      /** Application-defined discriminator. Core treats it as an opaque label. */
      type?: string;
      value: T;
      metadata?: Record<string, unknown>;
  }
  /** §8 — the environment composition runs in. */
  export interface BitFeedContext {
      viewer?: unknown;
      /** e.g. "home", "product-search", "game-store". Core assigns it no meaning. */
      surface?: string;
      session?: string;
      /** Unix seconds. Injected rather than read from the clock, so runs reproduce (§44). */
      now?: number;
      locale?: string;
      metadata?: Record<string, unknown>;
  }
  /** §43 — one line of a score explanation. */
  export interface FeedReason {
      provider: string;
      contribution?: number;
      label?: string;
      metadata?: Record<string, unknown>;
  }
  export type PlacementType = "organic" | "inserted" | "sponsored";
  export interface Placement {
      type: PlacementType;
      provider?: string;
  }
  /** §69 — a composed item. */
  export interface BitFeedItem<T = unknown> {
      candidate: BitFeedCandidate<T>;
      score?: number;
      reasons?: FeedReason[];
      placement?: Placement;
      /** Lane the item was drawn from, when the recipe used lane-based mixing (§16). */
      lane?: string;
      /** Provenance: the source provider(s) that produced this candidate (§9). */
      sources?: string[];
      metadata?: Record<string, unknown>;
  }
  /**
   * §43 — the stable, machine-readable score breakdown for one item.
   *
   * `signals` is keyed by scorer provider id, with each entry the weighted
   * contribution to `total` (policy downranks included under the policy
   * provider's id). A scorer omitted from the recipe, or one whose result was
   * unavailable, is simply absent — a key never appears with an invented value.
   * Human-readable copy stays on `item.reasons[].label`; this shape is the
   * contract applications may parse.
   */
  export interface ScoreBreakdown {
      total: number;
      signals: Record<string, number>;
      /** Lane provenance, when the recipe used lane-based mixing. */
      lane?: string;
      /** Source-provider provenance (§9). */
      sources?: string[];
      /** How the item was placed; explains inserted/sponsored items having no signals. */
      placement: PlacementType;
  }
  /** §70 — a generation receipt. */
  export interface BitFeedReceipt {
      recipeHash: string;
      engineVersion: string;
      generatedAt: number;
      candidateCount: number;
      eligibleCount: number;
      returned: number;
      providers: string[];
      /**
       * The stages the host enforced in this composition (`createBitFeed({
       * enforce })`), kind-qualified (`"filter:access.lists"`), in the order they
       * ran. Absent when the host enforces nothing, so receipts from engines
       * without enforcement keep their shape.
       */
      enforced?: string[];
      /**
       * How many candidates the enforced stages left out, sourced, inserted or
       * post-processed alike. A count, never ids. Present with `enforced`.
       */
      enforcedOut?: number;
      /**
       * The same count, split by the enforced stage that left each candidate out,
       * keyed as in `enforced` (`{ "filter:access.lists": 3, "filter:access.hold": 12 }`).
       * Every enforced stage is listed, with 0 where it left nothing out. Present
       * with `enforced`.
       */
      enforcedOutBy?: Record<string, number>;
  }
  export interface StageDiagnostic {
      stage: BitFeedStage;
      provider?: string;
      /** Candidates entering the stage. */
      in: number;
      /** Candidates leaving it. */
      out: number;
      /** Milliseconds. Wall-clock, so it is reporting only — never an input to composition. */
      durationMs?: number;
      notes?: string;
  }
  /**
   * Why a candidate is not in the feed: the first stage of the recipe that left
   * it out, and its provider when that stage has one. See
   * `BitFeedDiagnostics.dropReasons`.
   */
  export interface DropReason {
      stage: BitFeedStage;
      provider?: string;
  }
  export interface BitFeedDiagnostics {
      stages: StageDiagnostic[];
      /** Optional providers named by the recipe that were not registered (§25). */
      missingOptional: string[];
      /** Non-fatal problems: a provider that threw, a lane that came back empty. */
      warnings: string[];
      /** Per-lane candidate counts after sourcing and after mixing. */
      lanes: Record<string, {
          sourced: number;
          eligible: number;
          returned: number;
      }>;
      /**
       * Present only when asked for with `diagnostics: { dropReasons: true }`: for
       * each candidate the recipe's stages left out, the first stage that did.
       * - `filter` / `policy` (with the provider): it refused the candidate.
       * - `setops`: the recipe's set operations removed it.
       * - `mix`: eligible, but cut at the limit (or in no lane the mix draws on).
       * - `constrain` (with the provider): a constraint removed it.
       * - `insert`: its place went to an inserted item.
       * - `postprocess` (with the provider): a post-processor removed it.
       * The host's enforced stages are never listed here (`receipt.enforcedOut`
       * stays a count), nor are items an earlier page of the cursor delivered.
       */
      dropReasons?: Record<string, DropReason>;
  }
  /** §69 */
  export interface BitFeedResult<T = unknown> {
      items: BitFeedItem<T>[];
      /** Composed score per organic candidate id — `items` carries the order. */
      scores: Record<string, number>;
      /** §43 — score breakdown per organic candidate id. */
      explanations: Record<string, ScoreBreakdown>;
      /** The recipe this result was composed under, by identity. */
      recipe: {
          name: string;
          spec: string;
          hash: string;
      };
      cursor?: string;
      recipeHash: string;
      engineVersion: string;
      receipt: BitFeedReceipt;
      diagnostics?: BitFeedDiagnostics;
  }
  /** §6 — the pipeline stages, in execution order. */
  export const BITFEED_STAGES: readonly ["source", "normalize", "enforce", "setops", "enrich", "signal", "filter", "policy", "score", "dedupe", "mix", "constrain", "insert", "postprocess", "output"];
  export type BitFeedStage = (typeof BITFEED_STAGES)[number];
  /**
   * A candidate as it moves through the pipeline: the application's candidate
   * plus whatever the stages have learned about it. Providers receive the plain
   * `BitFeedCandidate`; this wrapper is the engine's own bookkeeping.
   */
  export interface WorkingCandidate<T = unknown> {
      candidate: BitFeedCandidate<T>;
      /** Lane(s) the candidate arrived in. A candidate may be sourced by several. */
      lanes: string[];
      /** Source provider ids that produced it. */
      sources: string[];
      signals: Record<string, SignalResult>;
      reasons: FeedReason[];
      score: number;
      policy?: PolicyDecision;
      /** The host-enforced policy's decision (`enforce.policy`), kept apart from the recipe's. */
      enforcedPolicy?: PolicyDecision;
      /** Set by an insert provider; organic candidates carry none. */
      placement?: Placement;
      metadata: Record<string, unknown>;
  }
  /** Arbitrary provider configuration, supplied verbatim from the recipe. */
  export type ProviderParams = Record<string, unknown>;
  export interface SourceInput {
      /** The recipe's `input` block for this source, verbatim. */
      params: ProviderParams;
      /** Per-source pagination state carried by the cursor (§71). */
      cursor?: string;
      /** Upper bound the engine would like; a source may return fewer or ignore it. */
      limit?: number;
  }
  /**
   * A source's paginated reply. Sources may return a bare array instead (§9's
   * signature); this shape exists so a source that *has* upstream pagination
   * state — a relay `until`, an API page token — can hand it back to be carried
   * in the feed cursor (§71) rather than losing it between pages.
   */
  export interface SourceResult<T = unknown> {
      candidates: BitFeedCandidate<T>[];
      /** Opaque to the engine; returned to this same source on the next page. */
      cursor?: string;
  }
  /** §9 — produces candidates. */
  export interface SourceProvider<T = unknown> {
      id: string;
      load(input: SourceInput, context: BitFeedContext): Promise<BitFeedCandidate<T>[] | SourceResult<T>>;
  }
  /** §10 — converts an application-native object into a candidate. */
  export interface Normalizer<TIn = unknown, TOut = unknown> {
      id: string;
      normalize(input: TIn, context: BitFeedContext): Promise<BitFeedCandidate<TOut> | null> | BitFeedCandidate<TOut> | null;
  }
  /** §11 */
  export interface SignalResult {
      value: number;
      metadata?: Record<string, unknown>;
  }
  /**
   * §11 — a measurable characteristic. Core assigns the number no meaning.
   *
   * Signals run as their own stage, after enrichment and before filtering, so a
   * filter or a scorer can act on one. Evaluated values are written to
   * `candidate.metadata.signals[providerId]`, which is how they reach providers
   * that only ever see a plain `BitFeedCandidate` — read them with `readSignal`
   * rather than a dotted field path, since provider ids contain dots.
   */
  export interface SignalProvider {
      id: string;
      evaluate(candidate: BitFeedCandidate, context: BitFeedContext): Promise<SignalResult>;
  }
  /** Where evaluated signal values live on a candidate. */
  export const SIGNAL_METADATA_KEY = "signals";
  /** §12 — adds metadata before filtering or scoring. */
  export interface Enricher {
      id: string;
      /**
       * Returns metadata to merge into the candidate's working metadata. Batched so
       * an enricher can amortise a network round trip across the whole pool.
       */
      enrich(candidates: BitFeedCandidate[], context: BitFeedContext, params: ProviderParams): Promise<Map<string, Record<string, unknown>>>;
  }
  /** §13 — basic eligibility. */
  export interface Filter {
      id: string;
      evaluate(candidate: BitFeedCandidate, context: BitFeedContext, params: ProviderParams): Promise<boolean>;
  }
  /** §14 — the shape BitFeed consumes from a policy layer such as BitGate. */
  export type PolicyEffect = "allow" | "deny" | "warn" | "downrank";
  export interface PolicyDecision {
      effect: PolicyEffect;
      /**
       * For `downrank`: multiplier applied to the final score, clamped to [0, 1].
       * Ignored for every other effect.
       */
      modifier?: number;
      label?: string;
      metadata?: Record<string, unknown>;
  }
  /** §14 — BitFeed consumes the decision without knowing why it was made. */
  export interface PolicyProvider {
      id: string;
      decide(candidate: BitFeedCandidate, context: BitFeedContext, params: ProviderParams): Promise<PolicyDecision>;
  }
  /** §15 */
  export interface ScoreResult {
      score: number;
      reason?: string;
      metadata?: Record<string, unknown>;
  }
  /** §15 — how much one consideration affects a candidate. */
  export interface Scorer {
      id: string;
      score(candidate: BitFeedCandidate, context: BitFeedContext, params: ProviderParams): Promise<ScoreResult>;
  }
  export interface RankedCandidate<T = unknown> extends WorkingCandidate<T> {
  }
  /** §18 — shapes the final distribution. */
  export interface Constraint {
      id: string;
      apply(candidates: RankedCandidate[], context: BitFeedContext, params: ProviderParams): Promise<RankedCandidate[]>;
  }
  export interface InsertRequest {
      /** How many organic items the composed list currently holds. */
      organicCount: number;
      /** Slot indices the engine is offering, ascending. */
      slots: number[];
      params: ProviderParams;
  }
  /**
   * §19 — places non-organic objects into a composed collection. An inserted item
   * does not participate in organic ranking, by design.
   */
  export interface InsertProvider<T = unknown> {
      id: string;
      /**
       * Returns candidates keyed by the slot index they should occupy. A provider
       * may fill fewer slots than offered, or none.
       */
      insert(request: InsertRequest, context: BitFeedContext): Promise<Map<number, BitFeedCandidate<T>>>;
  }
  /** §20 — acts after ranking and mixing. */
  export interface PostProcessor {
      id: string;
      process(items: BitFeedItem[], context: BitFeedContext, params: ProviderParams): Promise<BitFeedItem[]>;
  }
  /** §34 — maps a preference profile onto a candidate. */
  export interface PreferenceProfile {
      /** Topic/key → weight. Positive is interest, negative is disinterest (§35). */
      weights: Record<string, number>;
      /** Keys that must never appear, whatever the score says (§37). */
      exclusions?: string[];
      /** Key → unix seconds after which the snooze lapses (§35). */
      snoozed?: Record<string, number>;
  }
  export interface PreferenceResolver {
      id: string;
      evaluate(candidate: BitFeedCandidate, preferences: PreferenceProfile, context: BitFeedContext): Promise<number>;
  }
  /** §72 — caching is an adapter, never a requirement. */
  export interface CacheAdapter {
      get(key: string): Promise<unknown>;
      set(key: string, value: unknown, ttl?: number): Promise<void>;
  }
  export interface Logger {
      debug?(message: string, detail?: unknown): void;
      warn?(message: string, detail?: unknown): void;
      error?(message: string, detail?: unknown): void;
  }
}

declare namespace __errors {
  /**
   * Errors carry a stable `code` so hosts can branch on failures without string
   * matching. Anything a host is expected to handle differently gets its own
   * class; everything else is a plain BitFeedError with a code.
   */
  export type BitFeedErrorCode = "recipe-invalid" | "recipe-unsupported-spec" | "recipe-expired" | "capability-missing" | "enforce-missing" | "provider-duplicate" | "provider-failed" | "cursor-invalid" | "cursor-mismatch" | "worker-failed" | "worker-request-invalid";
  export class BitFeedError extends Error {
      readonly code: BitFeedErrorCode;
      readonly detail?: unknown;
      constructor(code: BitFeedErrorCode, message: string, detail?: unknown);
  }
  /** A recipe failed structural validation (§23). */
  export class RecipeValidationError extends BitFeedError {
      /** Every problem found, not just the first — validation does not short-circuit. */
      readonly issues: string[];
      constructor(issues: string[]);
  }
  /**
   * A recipe named a required capability the registry cannot satisfy (§25).
   * Missing *optional* capabilities never raise — composition continues and the
   * omission is reported in diagnostics.
   */
  export class MissingCapabilityError extends BitFeedError {
      readonly missing: string[];
      constructor(missing: string[]);
  }
  /**
   * A provider threw. Whether this is fatal is the recipe's call: an entry marked
   * `optional: true` degrades to a diagnostic warning instead (§25).
   */
  export class ProviderError extends BitFeedError {
      readonly provider: string;
      readonly cause: unknown;
      constructor(provider: string, cause: unknown);
  }
}

declare namespace __recipe_types {
  /**
   * The Feed Recipe (§23) — a declarative, serializable description of a
   * composition pipeline.
   *
   * A recipe references providers by id; it never contains behaviour. That is the
   * whole point: a recipe can be published, forked, and signed (§26, §64, §65)
   * precisely because reading one tells you which capabilities it needs without
   * executing anything.
   */
  import ProviderParams = __types.ProviderParams;
  /** Base shape shared by every provider reference in a recipe. */
  export interface ProviderEntry {
      provider: string;
      params?: ProviderParams;
      /**
       * When true, a missing or failing provider is a diagnostic warning instead of
       * an error (§25). Independent of the top-level `optional` capability list:
       * this governs runtime failure, that one governs resolution.
       */
      optional?: boolean;
  }
  /** §9 — a candidate pool, optionally tagged with the lane it feeds. */
  export interface SourceEntry extends ProviderEntry {
      /** Lane for mixing and set operations. Defaults to the provider id. */
      lane?: string;
      /** Passed to the source verbatim as `SourceInput.params`. */
      input?: ProviderParams;
      /** Per-source candidate ceiling, before filtering. */
      limit?: number;
      /** Normalizer applied to this source's output (§10). */
      normalizer?: string;
  }
  /** §17 — a formal operation between candidate pools. */
  export interface SetOpEntry {
      op: "union" | "intersection" | "difference";
      /**
       * Operand lanes, applied left to right: `difference` with `["a","b","c"]`
       * means a − b − c.
       */
      lanes: string[];
      /** Lane the result is written to. May overwrite an operand. */
      into: string;
  }
  /** §15 — a weighted scoring term. */
  export interface ScorerEntry extends ProviderEntry {
      /**
       * Relative weight. Weights are normalized across all scorers, so
       * `[2, 1, 1]` and `[0.5, 0.25, 0.25]` produce identical rankings.
       */
      weight: number;
  }
  /** §16 — a lane's share of the output. */
  export interface MixEntry {
      lane: string;
      /** Relative share. Normalized across all entries, so shares need not sum to 1. */
      ratio: number;
      /**
       * A fill lane takes a place only once every other lane has run out, so it
       * fills a page that would otherwise come up short. Each item it places
       * carries an explanation line saying so. At most one per mix, and a mix
       * needs at least one lane without it. Its `ratio` is still required, and
       * this engine ignores it: an engine older than `fill` ignores the field and
       * mixes the lane at that share, so keep it small.
       */
      fill?: boolean;
  }
  /** §19 — non-organic placement. */
  export interface InsertEntry extends ProviderEntry {
      /** Offer a slot after every N organic items. */
      every?: number;
      /** Explicit zero-based slot indices, used instead of `every`. */
      at?: number[];
  }
  /** §14 */
  export interface PolicyEntry extends ProviderEntry {
  }
  /** §65 — where a forked recipe came from. */
  export interface RecipeFork {
      source: string;
      version?: string;
  }
  export interface FeedRecipe {
      spec: string;
      name: string;
      /** Stable identifier for addressing/publishing (§64). */
      id?: string;
      version?: string;
      description?: string;
      /** Providers that must be registered, or composition fails (§25). */
      requires?: string[];
      /** Providers used when present and skipped when absent (§25). */
      optional?: string[];
      /** Fixes the exploration seed, making a run bit-for-bit reproducible (§45). */
      seed?: string;
      /**
       * How much of the ordering is given over to seeded exploration, in [0, 1]
       * (§48). What counts as exploration is up to the registered providers; core
       * only carries the number and exposes it to them.
       */
      exploration?: number;
      /** Default page size. `compose({limit})` overrides it. */
      limit?: number;
      /**
       * Unix seconds after which the recipe should no longer be composed. A
       * publisher uses this to retire a recipe they no longer stand behind;
       * `compose()` refuses an expired recipe with a `recipe-expired` error,
       * judged against the composition clock (`context.now`), so the check is as
       * deterministic as the rest of the run. Consumers wanting a grace path catch
       * that error and fall back to a recipe of their own.
       */
      expires?: number;
      sources: SourceEntry[];
      setOps?: SetOpEntry[];
      enrichers?: ProviderEntry[];
      /**
       * §11 — measurable characteristics evaluated after enrichment and before
       * filtering, so filters and scorers can both act on them.
       */
      signals?: ProviderEntry[];
      /**
       * §13. A filter runs on the organic pool. With `alsoInserts: true` it also
       * vets each inserted candidate (§19), after the host's enforced rules; an
       * insert it refuses is dropped and its slot goes back to the organic feed.
       * An insert that lacks the field the filter's `params.field` names is let
       * through, so an application's own cards survive a filter written for
       * listings. Off by default: a recipe without it composes as before.
       */
      filters?: (ProviderEntry & {
          alsoInserts?: boolean;
      })[];
      policy?: PolicyEntry;
      scorers?: ScorerEntry[];
      /**
       * Of candidates sharing a key at `field`, keep the highest-scored and drop
       * the rest, across lanes, after scoring and before the mix. The mix then
       * plans each lane's share from unique candidates, so the page fills to its
       * limit. A candidate without the field is never a duplicate. Off unless set.
       */
      dedupe?: {
          field: string;
      };
      mix?: MixEntry[];
      constraints?: ProviderEntry[];
      inserts?: InsertEntry[];
      postProcessors?: ProviderEntry[];
      fork?: RecipeFork;
      metadata?: Record<string, unknown>;
  }
  /**
   * A validated recipe plus everything derived from it. `hash` covers the recipe
   * exactly as authored (canonical JSON), so it matches what a publisher signed —
   * engine defaults are deliberately not folded in first.
   */
  export interface ParsedRecipe {
      recipe: FeedRecipe;
      hash: string;
      /** Every provider id the recipe references, deduplicated and sorted. */
      providers: string[];
      /** Lanes produced by sources or set operations. */
      lanes: string[];
      /**
       * Forward-compatibility notices — fields this engine version does not
       * understand and therefore ignored (they still count toward `hash`, which
       * covers the recipe exactly as authored). Surfaced in compose diagnostics.
       */
      warnings?: string[];
  }
}

declare namespace __registry_index {
  import ParsedRecipe = __recipe_types.ParsedRecipe;
  import Constraint = __types.Constraint;
  import Enricher = __types.Enricher;
  import Filter = __types.Filter;
  import InsertProvider = __types.InsertProvider;
  import Normalizer = __types.Normalizer;
  import PolicyProvider = __types.PolicyProvider;
  import PostProcessor = __types.PostProcessor;
  import PreferenceResolver = __types.PreferenceResolver;
  import Scorer = __types.Scorer;
  import SignalProvider = __types.SignalProvider;
  import SourceProvider = __types.SourceProvider;
  export const PROVIDER_KINDS: readonly ["source", "normalizer", "signal", "enricher", "filter", "policy", "scorer", "constraint", "insert", "postProcessor", "preferenceResolver"];
  export type ProviderKind = (typeof PROVIDER_KINDS)[number];
  export interface RegisterOptions {
      /**
       * Replace an existing registration. Off by default: silently shadowing a
       * provider is how a recipe ends up quietly meaning something else, so the
       * intent has to be stated.
       */
      overwrite?: boolean;
  }
  /** What a registry can satisfy, by kind. */
  export type RegistrySnapshot = Record<ProviderKind, string[]>;
  /** A capability reference that cannot be satisfied, with the kind it needs. */
  export interface MissingCapability {
      kind: ProviderKind;
      id: string;
  }
  /** Outcome of checking a recipe against a registry (§25). */
  export interface CapabilityResolution {
      /** Required providers that are not registered. Non-empty means unrunnable. */
      missingRequired: string[];
      /** Optional providers that are not registered. Composition continues without them. */
      missingOptional: string[];
      /**
       * Kind-qualified detail behind `missingOptional`: exactly which stage lookups
       * will fail. An id can appear here for one kind while another kind's
       * registration satisfies a different stage.
       */
      missingOptionalRefs: MissingCapability[];
      /** Providers the recipe references that are registered. */
      satisfied: string[];
  }
  export class ProviderRegistry {
      private readonly maps;
      private set;
      registerSource(id: string, provider: SourceProvider, options?: RegisterOptions): this;
      registerNormalizer(id: string, provider: Normalizer, options?: RegisterOptions): this;
      registerSignal(id: string, provider: SignalProvider, options?: RegisterOptions): this;
      registerEnricher(id: string, provider: Enricher, options?: RegisterOptions): this;
      registerFilter(id: string, provider: Filter, options?: RegisterOptions): this;
      registerPolicy(id: string, provider: PolicyProvider, options?: RegisterOptions): this;
      registerScorer(id: string, provider: Scorer, options?: RegisterOptions): this;
      registerConstraint(id: string, provider: Constraint, options?: RegisterOptions): this;
      registerInsert(id: string, provider: InsertProvider, options?: RegisterOptions): this;
      registerPostProcessor(id: string, provider: PostProcessor, options?: RegisterOptions): this;
      registerPreferenceResolver(id: string, provider: PreferenceResolver, options?: RegisterOptions): this;
      getSource(id: string): SourceProvider | undefined;
      getNormalizer(id: string): Normalizer | undefined;
      getSignal(id: string): SignalProvider | undefined;
      getEnricher(id: string): Enricher | undefined;
      getFilter(id: string): Filter | undefined;
      getPolicy(id: string): PolicyProvider | undefined;
      getScorer(id: string): Scorer | undefined;
      getConstraint(id: string): Constraint | undefined;
      getInsert(id: string): InsertProvider | undefined;
      getPostProcessor(id: string): PostProcessor | undefined;
      getPreferenceResolver(id: string): PreferenceResolver | undefined;
      /** True if any kind of provider is registered under `id`. */
      has(id: string): boolean;
      /** Removes `id` from every kind. Returns true if anything was removed. */
      unregister(id: string): boolean;
      /** Every registered id, deduplicated and sorted. */
      capabilities(): string[];
      /** Registered ids grouped by kind — the input a recipe builder needs (§67). */
      snapshot(): RegistrySnapshot;
      /**
       * Checks a recipe against this registry (§25).
       *
       * Resolution is kind-aware: a recipe's policy entry is only satisfied by a
       * registered *policy* provider — an id registered as, say, a filter does not
       * count, because the executor's per-stage lookup would come back empty and
       * the stage would silently not run.
       *
       * Optionality is per reference, not per id. A provider referenced by a
       * pipeline stage counts as required unless that entry sets `optional: true`
       * or the id appears in the recipe's `optional` list; the same id may be
       * optional in one stage and required in another. A source's normalizer
       * inherits the source's optionality — a lane the recipe can live without must
       * not make its normalizer load-bearing.
       *
       * The recipe's `requires` list is additive and kind-blind — it can demand a
       * capability the pipeline does not reference directly (a signal a scorer
       * reads, say), and it outranks a per-entry optional flag.
       */
      resolve(parsed: ParsedRecipe): CapabilityResolution;
      /** `resolve`, but throws when a required capability is missing. */
      assertSatisfies(parsed: ParsedRecipe): CapabilityResolution;
  }
  export function createRegistry(): ProviderRegistry;
}

declare namespace __recipe_parse {
  import FeedRecipe = __recipe_types.FeedRecipe;
  import ParsedRecipe = __recipe_types.ParsedRecipe;
  /** Every provider id a recipe references, deduplicated and sorted. */
  export function recipeProviders(recipe: FeedRecipe): string[];
  /** Lanes a recipe produces, in the order they first appear. */
  export function recipeLanes(recipe: FeedRecipe): string[];
  /**
   * The recipe's stable identity (§26). Hashed over the recipe exactly as
   * authored rather than over a defaults-filled copy, so the hash matches what a
   * publisher signed and does not drift when engine defaults change.
   */
  export function hashRecipe(recipe: FeedRecipe): string;
  /** Validates `input` and derives its providers, lanes, and hash. */
  export function parseRecipe(input: unknown): ParsedRecipe;
  /** Convenience for recipes arriving as JSON text (a relay event, a file). */
  export function parseRecipeJson(json: string): ParsedRecipe;
  /**
   * Produces a fork of `recipe` carrying ancestry metadata (§65). The fork's own
   * hash necessarily differs, which is what makes the ancestry worth recording.
   */
  export function forkRecipe(recipe: FeedRecipe, changes: Partial<FeedRecipe>, source?: string): FeedRecipe;
}

declare namespace __recipe_validate {
  import SourceEntry = __recipe_types.SourceEntry;
  export function isValidProviderId(id: string): boolean;
  /** The namespace half of a provider id, or null if the id is malformed. */
  export function providerNamespace(id: string): string | null;
  /** The lane a source feeds. Defaults to the provider id so every source has one. */
  export function sourceLane(entry: SourceEntry): string;
  /**
   * Forward-compatibility warnings for a structurally valid recipe (§26).
   *
   * Unknown top-level fields are ignored, not rejected: a recipe written for a
   * later minor engine may carry fields this version has never heard of, and
   * refusing it would make every addition a breaking change. But ignoring
   * silently would hide real behavior differences, so each ignored field is
   * named. The fields still count toward the recipe hash, which covers the
   * document exactly as authored.
   */
  export function recipeWarnings(input: unknown): string[];
  /** Returns every structural problem with `input`. An empty array means valid. */
  export function validateRecipe(input: unknown): string[];
}

declare namespace __recipe_index {
  export import FeedRecipe = __recipe_types.FeedRecipe;
  export import InsertEntry = __recipe_types.InsertEntry;
  export import MixEntry = __recipe_types.MixEntry;
  export import ParsedRecipe = __recipe_types.ParsedRecipe;
  export import PolicyEntry = __recipe_types.PolicyEntry;
  export import ProviderEntry = __recipe_types.ProviderEntry;
  export import RecipeFork = __recipe_types.RecipeFork;
  export import ScorerEntry = __recipe_types.ScorerEntry;
  export import SetOpEntry = __recipe_types.SetOpEntry;
  export import SourceEntry = __recipe_types.SourceEntry;
  export import forkRecipe = __recipe_parse.forkRecipe;
  export import hashRecipe = __recipe_parse.hashRecipe;
  export import parseRecipe = __recipe_parse.parseRecipe;
  export import parseRecipeJson = __recipe_parse.parseRecipeJson;
  export import recipeLanes = __recipe_parse.recipeLanes;
  export import recipeProviders = __recipe_parse.recipeProviders;
  export import isValidProviderId = __recipe_validate.isValidProviderId;
  export import providerNamespace = __recipe_validate.providerNamespace;
  export import recipeWarnings = __recipe_validate.recipeWarnings;
  export import sourceLane = __recipe_validate.sourceLane;
  export import validateRecipe = __recipe_validate.validateRecipe;
}

declare namespace __pipeline_compose {
  import FeedRecipe = __recipe_types.FeedRecipe;
  import ParsedRecipe = __recipe_types.ParsedRecipe;
  import ProviderEntry = __recipe_types.ProviderEntry;
  import ProviderRegistry = __registry_index.ProviderRegistry;
  import BitFeedCandidate = __types.BitFeedCandidate;
  import BitFeedContext = __types.BitFeedContext;
  import BitFeedItem = __types.BitFeedItem;
  import BitFeedResult = __types.BitFeedResult;
  import CacheAdapter = __types.CacheAdapter;
  import Logger = __types.Logger;
  import ProviderParams = __types.ProviderParams;
  import ScoreBreakdown = __types.ScoreBreakdown;
  export interface BitFeedOptions {
      registry: ProviderRegistry;
      cache?: CacheAdapter;
      logger?: Logger;
      /** Page size when neither the request nor the recipe names one. */
      defaultLimit?: number;
      /**
       * How many pages' worth of candidates to carry into the constraint stage.
       * Constraints that drop items need slack; 3 is enough for the usual
       * "max 2 per creator per 10" shapes without ranking the whole pool.
       */
      overfetch?: number;
      /** Wall clock, used only when `context.now` is absent. Injectable for tests. */
      now?: () => number;
      /**
       * Stages the host runs in every composition, whatever the recipe says.
       * See `EnforceOptions`.
       */
      enforce?: EnforceOptions;
  }
  /** One host-enforced stage: a registered provider and its params. */
  export interface EnforcedEntry {
      provider: string;
      params?: ProviderParams;
  }
  /**
   * Host-enforced stages (`createBitFeed({ registry, enforce })`).
   *
   * A recipe is data that can be shared, forked and published, so it must not
   * be able to remove a rule the host lives by: an operator's block list, a
   * viewer's mutes. Stages named here run in **every** composition this engine
   * performs, and no recipe can drop, reorder or weaken them:
   *
   * - They run right after sourcing and normalizing, before set operations,
   *   enrichment and the recipe's own filters, so what they exclude never takes
   *   a slot, never reaches an enricher and never counts as eligible.
   * - They run again over inserted candidates before those are placed, and over
   *   anything a post-processor adds or changes, so nothing reaches the output
   *   without passing them.
   * - They fail closed. A missing provider refuses the composition
   *   (`enforce-missing`); a provider that throws for a candidate drops that
   *   candidate, with a warning. That is the opposite of a recipe's optional
   *   filter, which keeps a candidate on error, because here a bug that let
   *   items through would lift the rule.
   * - `policy`: `deny` drops, `downrank` multiplies the composed score after
   *   the recipe's own policy (so the two compound), `warn` and `allow` keep.
   *
   * What the stages *mean* is the providers' business; Core only guarantees
   * they run. The receipt names them (`receipt.enforced`).
   */
  export interface EnforceOptions {
      /** Filters, ANDed, in order. */
      filters?: readonly EnforcedEntry[];
      /** One policy provider. */
      policy?: EnforcedEntry;
  }
  export interface ComposeRequest<T = unknown> {
      recipe: FeedRecipe | ParsedRecipe;
      context?: BitFeedContext;
      /**
       * Candidates supplied directly, as in §1's `compose({candidates, context,
       * recipe})`. They reach the pipeline through the built-in `bitfeed.input`
       * source, so they pass through exactly the same stages as sourced ones.
       */
      candidates?: BitFeedCandidate<T>[];
      /**
       * Shorthand for `context.viewer`, so the canonical call reads
       * `compose({candidates, viewer, recipe})`. When the context also names a
       * viewer, the context wins — it is the more explicit statement.
       */
      viewer?: unknown;
      limit?: number;
      cursor?: string;
      /**
       * Collect per-stage diagnostics. Off by default; it costs timing calls.
       * `{ dropReasons: true }` turns them on and also says, per candidate the
       * recipe left out, the first stage that did (`diagnostics.dropReasons`).
       */
      diagnostics?: boolean | {
          dropReasons?: boolean;
      };
  }
  export class BitFeed {
      private readonly registry;
      private readonly cache;
      private readonly logger;
      private readonly defaultLimit;
      private readonly overfetch;
      private readonly clock;
      private readonly enforce;
      constructor(options: BitFeedOptions);
      /**
       * Resolves the enforced stages against the registry, refusing when one is
       * not registered: an enforced rule that silently did not run would be the
       * one failure enforcement exists to prevent. Resolved per composition, as
       * recipe providers are, since the registry may change between runs.
       */
      private enforcedStages;
      /** The cache adapter this engine was built with (§72). Providers may share it. */
      get cacheAdapter(): CacheAdapter;
      /**
       * §43 — "Why am I seeing this?" as one call.
       *
       * Instance method for discoverability; identical to the exported
       * `explainItem`. The breakdown is derived from the item itself (see
       * `explainItem` for the guarantees), so it needs no registry access and is
       * safe on items that crossed a serialization boundary.
       */
      explain(item: BitFeedItem): ScoreBreakdown;
      compose<T = unknown>(request: ComposeRequest<T>): Promise<BitFeedResult<T>>;
  }
  /**
   * §43 — the stable score breakdown for one composed item.
   *
   * Derived entirely from the item, so it works on an item from any result, any
   * page, any engine instance — nothing is resolved lazily against live provider
   * state, which is what lets the explanation stay true to the composition that
   * actually happened rather than to the providers as they are now. A reason
   * without a numeric contribution is reported as 0 rather than invented.
   */
  export function explainItem(item: BitFeedItem): ScoreBreakdown;
  /** §68 — the high-level entry point. */
  export function createBitFeed(options: BitFeedOptions): BitFeed;
  /** Unused in the executor but part of the public surface for provider authors. */
  export type { ProviderEntry };
}

declare namespace __pipeline_explain_format {
  /**
   * §43 (presentation) — human-readable formatting of a composed item's score
   * breakdown.
   *
   * `explainItem` (compose.ts) returns the machine-readable `ScoreBreakdown`;
   * these turn it into copy an app can show. Every registry/social feed wants a
   * "why did this rank here?" affordance, and the numbers are already on the item
   * — the only thing missing was the last formatting step, which everyone
   * re-invents. This stays DOM-free (core is headless); a ~10-line DOM renderer
   * built on `explanationRows` lives in examples/explain.js.
   *
   * Formatting reads from `item.reasons` rather than the collapsed
   * `ScoreBreakdown.signals`, because reasons carry the human `label` a scorer
   * attached (§69) — "Recency", not "bitfeed.recency" — while still aggregating
   * by provider so a scorer that contributed twice shows once.
   */
  import BitFeedItem = __types.BitFeedItem;
  export interface ExplanationRow {
      /** Scorer/policy provider id, e.g. "bitfeed.recency". */
      provider: string;
      /**
       * Human copy: the reason's `label` when set, else a prettified provider id.
       * An empty label is kept empty: the recipe said this provider has nothing to
       * say about this item (`params.reason`).
       */
      label: string;
      /** Signed weighted contribution to the total (policy downranks are negative). */
      contribution: number;
      /** Share of the total contribution magnitude, in [0, 1] — for bar widths. */
      share: number;
  }
  export interface FormatExplanationOptions {
      /** Cap the rows folded into the one-liner (rest summarized as "+N more"). */
      maxRows?: number;
      /** Decimal places for contribution values. Default 2. */
      precision?: number;
  }
  /**
   * The item's contributions, one row per provider and label, aggregated and
   * sorted by magnitude (largest influence first). Two entries of one provider
   * that say different things (`bitfeed.fieldScore` on two fields) are two
   * rows; a reason with no label folds into its provider's row. DOM-free and
   * stable: derived from the item alone, so it works on any item from any page
   * or engine instance.
   */
  export function explanationRows(item: BitFeedItem): ExplanationRow[];
  /**
   * A compact one-line explanation, e.g.
   *   "Recency +0.42 · Quality +0.31 · Diversity −0.08 → 0.65"
   * Inserted/sponsored items with no organic score read as "Sponsored" /
   * "Inserted" instead of an empty breakdown.
   */
  export function formatExplanation(item: BitFeedItem, options?: FormatExplanationOptions): string;
}

declare namespace __pipeline_ordering {
  import WorkingCandidate = __types.WorkingCandidate;
  /**
   * Sorts by score descending, then by seeded tiebreak, then by candidate id.
   * Returns a new array; the input is untouched so diagnostics can compare.
   */
  export function rankDeterministically<T>(candidates: readonly WorkingCandidate<T>[], seed: string): WorkingCandidate<T>[];
  /**
   * The first `count` of `rankDeterministically(candidates, seed)`, without
   * sorting the rest. The order is total, so the top `count` are the same
   * candidates in the same order either way; this keeps a heap of `count` and
   * compares each other candidate once against the worst of them, so the
   * tiebreak hash is computed only for ties near the cut.
   */
  export function rankTop<T>(candidates: readonly WorkingCandidate<T>[], seed: string, count: number): WorkingCandidate<T>[];
}

declare namespace __pipeline_setops {
  /**
   * Set operations between candidate pools (§17).
   *
   * The operations are universal even when the objects are not: "Following UNION
   * Bitcoin Interests DIFFERENCE Muted" and "Strategy Games INTERSECTION Linux
   * DIFFERENCE Owned" are the same three operations over completely different
   * candidate types.
   *
   * Lanes are ordered id lists rather than sets, so a union preserves the order
   * its operands arrived in and the result stays reproducible.
   */
  import SetOpEntry = __recipe_types.SetOpEntry;
  /** lane name → candidate ids, in order, deduplicated. */
  export type LaneMap = Map<string, string[]>;
  /**
   * Applies set operations in order, writing each result to its `into` lane.
   * Operations see the lanes as they stand when they run, so a later op can
   * consume an earlier op's output.
   */
  export function applySetOps(lanes: LaneMap, ops: readonly SetOpEntry[]): LaneMap;
  /**
   * Which lanes survive a set-operation block.
   *
   * The rule, applied in recipe order: an operation *consumes* its operands and
   * *produces* its target. Lanes no operation touches pass through unchanged.
   *
   * So `union[following, interests] -> core` then `difference[core, muted] ->
   * core` leaves only `core` live: the three source lanes were folded into it,
   * which is what writing that pipeline plainly meant. A candidate left in no
   * live lane is dropped from the pool — that is how DIFFERENCE removes muted
   * creators rather than merely hiding them from one lane.
   *
   * `sourceLanes` is the lanes sources produced; op targets are added as the fold
   * reaches them.
   */
  export function liveLanes(sourceLanes: Iterable<string>, ops: readonly SetOpEntry[]): Set<string>;
}

declare namespace __pipeline_mix {
  /**
   * Lane-based composition (§16).
   *
   * Mixing is deliberately separate from scoring. A feed that wants "50%
   * following, 25% interests, 15% discovery, 10% editorial" should *get* that,
   * rather than hoping a global score naturally lands there — which it does not,
   * because the lanes' score distributions are unrelated to each other.
   *
   * The scheduler is deficit round-robin: at every position, the lane furthest
   * behind its target share takes the slot. That spreads lanes evenly through the
   * output instead of emitting them in blocks, degrades gracefully when a lane
   * runs dry (the remaining lanes absorb its share), and is fully deterministic.
   *
   * A fill lane stays out of that schedule: it takes a place only when no other
   * lane has anything left, so it can top up a short page but never crowd out
   * a lane that still has items. Its ratio is ignored.
   */
  import MixEntry = __recipe_types.MixEntry;
  import WorkingCandidate = __types.WorkingCandidate;
  export interface MixInput<T = unknown> {
      lane: string;
      ratio: number;
      /** Lane members, already ranked. */
      items: WorkingCandidate<T>[];
      /** Takes places only once every other lane is exhausted (`MixEntry.fill`). */
      fill?: boolean;
  }
  /** The explanation line on every item a fill lane places. */
  export const FILL_REASON_LABEL = "fills the page: the other lanes ran short";
  /**
   * Normalizes ratios to sum to 1. Recipes may write shares as percentages,
   * fractions, or arbitrary weights; all three should mean the same thing.
   */
  export function normalizeRatios(entries: readonly MixEntry[]): Map<string, number>;
  /**
   * Draws up to `limit` items across lanes according to their shares.
   *
   * A candidate present in several lanes is emitted once, credited to whichever
   * lane drew it first — double-counting it would quietly inflate that lane's
   * share of the output.
   *
   * Fill lanes are drawn from only when every other lane is exhausted, in the
   * order given (a recipe may have only one).
   */
  export function mixLanes<T = unknown>(lanes: readonly MixInput<T>[], limit: number): WorkingCandidate<T>[];
}

declare namespace __pipeline_insert {
  /**
   * Non-organic placement (§19).
   *
   * The load-bearing rule: an inserted item does not participate in organic
   * ranking. It is placed into a slot, not scored into one. That is what keeps
   * "paid placement" and "what the algorithm thinks you want" separable — and
   * why §62's rule that bids never influence organic ranking is enforceable
   * rather than merely promised.
   */
  import InsertEntry = __recipe_types.InsertEntry;
  import BitFeedCandidate = __types.BitFeedCandidate;
  import BitFeedItem = __types.BitFeedItem;
  /**
   * Final-list positions this entry is offered, ascending.
   *
   * `every: N` offers a slot after every N organic items — so with N=12 the
   * offered positions are 12, 25, 38, …, each separated by twelve organic items
   * plus the previous insertion. `at` names positions directly.
   */
  export function insertionSlots(entry: InsertEntry, limit: number): number[];
  export interface PlacedInsert {
      slot: number;
      provider: string;
      candidate: BitFeedCandidate;
      /** `sponsored` when the provider says so, else `inserted`. */
      sponsored: boolean;
  }
  /**
   * Weaves inserts into the organic list, capped at `limit` total items.
   *
   * Inserts displace organic items off the tail rather than extending the page:
   * a caller that asked for 20 items gets 20. Displaced organics are not lost —
   * the cursor only advances by the organic ids actually delivered, so they lead
   * the next page.
   */
  export function weaveInserts(organic: BitFeedItem[], inserts: readonly PlacedInsert[], limit: number): BitFeedItem[];
}

declare namespace __pipeline_runtime {
  /**
   * Reserved context keys and the small helpers stages share.
   *
   * Providers sometimes need to know something about the *run* rather than the
   * candidate — the seed they should draw exploration from, how adventurous the
   * viewer asked to be (§48). Rather than widen `BitFeedContext` with engine
   * internals, the engine publishes those under reserved `metadata` keys, all
   * namespaced so an application's own metadata can never collide with them.
   */
  import BitFeedCandidate = __types.BitFeedCandidate;
  import BitFeedContext = __types.BitFeedContext;
  export const RUNTIME_KEYS: {
      /** Candidates handed straight to `compose()`, read by the `bitfeed.input` source. */
      readonly candidates: "bitfeed:candidates";
      /** The resolved exploration seed for this run (§45). */
      readonly seed: "bitfeed:seed";
      /** Exploration level in [0, 1] (§48). */
      readonly exploration: "bitfeed:exploration";
      /** Hash of the recipe being executed. */
      readonly recipeHash: "bitfeed:recipeHash";
  };
  export interface RuntimeInfo {
      seed: string;
      exploration: number;
      recipeHash: string;
      candidates: BitFeedCandidate[];
  }
  export function markComposed(context: BitFeedContext): BitFeedContext;
  export function isComposed(context: BitFeedContext): boolean;
  export function withRuntime(context: BitFeedContext, runtime: RuntimeInfo): BitFeedContext;
  export function runtimeSeed(context: BitFeedContext): string;
  export function runtimeExploration(context: BitFeedContext): number;
  export function runtimeCandidates(context: BitFeedContext): BitFeedCandidate[];
  /**
   * `context.now` when the caller supplied one, else the wall clock.
   *
   * This is the *only* place in the engine and the portable providers that may
   * read a clock, which is why `.semgrep.yml` bans `Date.now()` everywhere under
   * `pipeline/` and `providers/` except here. Time is an input to composition —
   * freshness, snoozes, fatigue — so a stage that reads it directly would make
   * the same inputs produce different feeds a second apart, quietly voiding §44.
   *
   * The executor resolves it once per run and puts the result on the context it
   * hands to every provider, so a provider calling this normally gets the run's
   * timestamp; the fallback only matters when one is invoked directly, as in a
   * unit test. Callers that need reproducible output should always pass `now`.
   */
  export function resolveNow(context: BitFeedContext, fallback?: () => number): number;
}

declare namespace __pipeline_index {
  export import BitFeed = __pipeline_compose.BitFeed;
  export import createBitFeed = __pipeline_compose.createBitFeed;
  export import explainItem = __pipeline_compose.explainItem;
  export import BitFeedOptions = __pipeline_compose.BitFeedOptions;
  export import ComposeRequest = __pipeline_compose.ComposeRequest;
  export import EnforceOptions = __pipeline_compose.EnforceOptions;
  export import EnforcedEntry = __pipeline_compose.EnforcedEntry;
  export import explanationRows = __pipeline_explain_format.explanationRows;
  export import formatExplanation = __pipeline_explain_format.formatExplanation;
  export import ExplanationRow = __pipeline_explain_format.ExplanationRow;
  export import FormatExplanationOptions = __pipeline_explain_format.FormatExplanationOptions;
  export import rankDeterministically = __pipeline_ordering.rankDeterministically;
  export import applySetOps = __pipeline_setops.applySetOps;
  export import liveLanes = __pipeline_setops.liveLanes;
  export import LaneMap = __pipeline_setops.LaneMap;
  export import mixLanes = __pipeline_mix.mixLanes;
  export import normalizeRatios = __pipeline_mix.normalizeRatios;
  export import MixInput = __pipeline_mix.MixInput;
  export import insertionSlots = __pipeline_insert.insertionSlots;
  export import weaveInserts = __pipeline_insert.weaveInserts;
  export import PlacedInsert = __pipeline_insert.PlacedInsert;
  export import RUNTIME_KEYS = __pipeline_runtime.RUNTIME_KEYS;
  export import resolveNow = __pipeline_runtime.resolveNow;
  export import runtimeCandidates = __pipeline_runtime.runtimeCandidates;
  export import runtimeExploration = __pipeline_runtime.runtimeExploration;
  export import runtimeSeed = __pipeline_runtime.runtimeSeed;
  export import withRuntime = __pipeline_runtime.withRuntime;
  export import RuntimeInfo = __pipeline_runtime.RuntimeInfo;
}

declare namespace __random_index {
  export interface SeededRandom {
      /** The seed string this generator was built from. */
      readonly seed: string;
      /** Uniform in [0, 1). */
      next(): number;
      /** Uniform integer in [0, bound). Returns 0 when `bound <= 0`. */
      nextInt(bound: number): number;
      /** A fresh generator for a sub-stream, so one caller cannot desync another. */
      derive(label: string): SeededRandom;
  }
  export function createSeededRandom(seed: string): SeededRandom;
  export interface SeedParts {
      recipeHash?: string;
      viewer?: string;
      surface?: string;
      session?: string;
      /** Usually a day bucket, so exploration rotates on a cadence you control. */
      epoch?: string;
      /** An explicit seed from the recipe, which wins over everything else. */
      explicit?: string;
  }
  /**
   * Builds the seed string from whichever parts the caller has (§45). Fields are
   * joined with a separator that cannot occur in them, so `{viewer: "a", surface:
   * "b"}` and `{viewer: "a:b"}` can never collide into the same seed.
   */
  export function buildSeed(parts: SeedParts): string;
  /**
   * Fisher-Yates against a seeded generator. Returns a new array; the input is
   * left alone so a caller can keep the pre-shuffle order for diagnostics.
   */
  export function seededShuffle<T>(items: readonly T[], random: SeededRandom): T[];
}

declare namespace __cache_index {
  /**
   * Caching adapter (§72).
   *
   * Core defines the interface and ships one trivial implementation. It does not
   * require Redis, IndexedDB, or SQLite — a cache is an application's deployment
   * decision, and baking one in would make Core stop being environment-neutral
   * (§28).
   */
  import CacheAdapter = __types.CacheAdapter;
  export import CacheAdapter = __types.CacheAdapter;
  export interface MemoryCacheOptions {
      /**
       * Maximum entries retained. On overflow the least-recently-used entry is
       * evicted, so a long-running process cannot grow without bound.
       */
      maxEntries?: number;
      /**
       * Clock, in unix milliseconds. Injectable so tests can advance time without
       * sleeping, and so a caller can keep cache expiry on the same clock as
       * `context.now` (§44).
       */
      now?: () => number;
  }
  /**
   * An in-memory LRU cache. Suitable for a single process or a browser tab; it is
   * not shared between workers or survivable across a restart, and it is not
   * meant to be — reach for a real adapter when you need either.
   */
  export class MemoryCache implements CacheAdapter {
      private readonly entries;
      private readonly maxEntries;
      private readonly now;
      constructor(options?: MemoryCacheOptions);
      get(key: string): Promise<unknown>;
      /** `ttl` is in seconds, matching the adapter interface in §72. */
      set(key: string, value: unknown, ttl?: number): Promise<void>;
      clear(): void;
      get size(): number;
  }
  /** A cache that stores nothing. The default, so caching is opt-in. */
  export class NullCache implements CacheAdapter {
      get(): Promise<unknown>;
      set(): Promise<void>;
  }
}

declare namespace __cursor_index {
  export const CURSOR_VERSION = 1;
  /**
   * How many delivered ids a cursor remembers. Bounded because a cursor travels
   * in URLs and request bodies: an unbounded set would grow without limit on a
   * deep scroll. Oldest ids are dropped first, so very deep paging can eventually
   * repeat an item rather than silently truncating the feed.
   */
  export const CURSOR_SEEN_LIMIT = 500;
  export interface CursorState {
      v: typeof CURSOR_VERSION;
      /** Guards against replaying a cursor against a different recipe. */
      recipeHash: string;
      /** Frozen at page one so exploration stays stable across pages (§45). */
      seed: string;
      /** Organic items delivered so far. */
      offset: number;
      session?: string;
      /**
       * Per-source pagination state, keyed by `${sourceIndex}:${providerId}` so the
       * same provider used by two lanes with different inputs keeps two cursors.
       * The index is stable because a cursor is bound to one recipe hash.
       */
      sources?: Record<string, string>;
      /** Recently delivered candidate ids, oldest first. */
      seen?: string[];
  }
  export function encodeCursor(state: CursorState): string;
  /**
   * Decodes a cursor and checks it belongs to `recipeHash`. A cursor from another
   * recipe is rejected rather than partially honoured — mixing one recipe's
   * pagination state into another's run produces a feed neither recipe describes.
   */
  export function decodeCursor(cursor: string, recipeHash: string): CursorState;
  /**
   * Advances a cursor by the ids just delivered, trimming to the seen limit.
   *
   * `sources`, when given, is the *complete* per-source state for the next page —
   * the executor merges this page's cursors with the previous ones (keeping the
   * cursor of a source that failed this page, dropping the cursor of a source
   * that reported itself exhausted) before calling this. Passing an empty map
   * therefore clears the state; omitting the argument keeps the previous state.
   */
  export function advanceCursor(previous: CursorState, deliveredIds: string[], sources?: Record<string, string>): CursorState;
}

declare namespace __worker_index {
  import BitFeed = __pipeline_compose.BitFeed;
  import ComposeRequest = __pipeline_compose.ComposeRequest;
  import BitFeedCandidate = __types.BitFeedCandidate;
  import BitFeedResult = __types.BitFeedResult;
  /** What either end needs of the channel between the page and the worker. */
  export interface WorkerFeedPort {
      postMessage(message: unknown): void;
      /** A browser `Worker`, `self` in a worker, or a `MessagePort`: listeners receive an event with `data`. */
      addEventListener?(type: string, listener: (event: any) => void): void;
      removeEventListener?(type: string, listener: (event: any) => void): void;
      /** Node's `worker_threads`: listeners receive the message itself. */
      on?(type: string, listener: (value: any) => void): unknown;
      off?(type: string, listener: (value: any) => void): unknown;
      /** Anything else: one handler, set as a property. */
      onmessage?: ((event: any) => void) | null;
      onerror?: ((event: any) => void) | null;
      /** A `MessagePort` delivers nothing until started. */
      start?(): void;
      terminate?(): unknown;
      close?(): unknown;
  }
  /** A compose sent to the worker: everything but the candidates, which already live there. */
  export type WorkerComposeRequest = Omit<ComposeRequest, "candidates">;
  /** Candidates to add (replacing any with the same id) and ids to remove. */
  export interface WorkerCandidateChange<T = unknown> {
      add?: BitFeedCandidate<T>[];
      remove?: string[];
  }
  export interface WorkerFeedOptions {
      /**
       * Makes the same `BitFeed` the worker's setup makes. When the port cannot be
       * had, fails to load, or misses `timeout`, every call composes on this thread
       * with it from then on, calls already waiting included. Without it, those
       * calls fail with a `worker-failed` error.
       */
      fallback?: () => BitFeed | Promise<BitFeed>;
      /** Milliseconds a call may wait for the worker's answer. No limit unless set. */
      timeout?: number;
  }
  export interface WorkerFeed {
      /** Sends the candidates once; they replace any sent before. */
      setCandidates<T>(candidates: BitFeedCandidate<T>[]): Promise<void>;
      /** Adds and removes candidates by id, sending only the change. */
      updateCandidates<T>(change: WorkerCandidateChange<T>): Promise<void>;
      /** Composes over the candidates sent so far. */
      compose<T = unknown>(request: WorkerComposeRequest): Promise<BitFeedResult<T>>;
      /** Ends the worker. Calls still waiting fail. */
      close(): void;
  }
  /**
   * Answers a page's `createWorkerFeed` on `port` (in a browser worker, `self`).
   * `setup` makes the `BitFeed` (registry, enforced stages, clock) once, on the
   * first compose. Returns a function that stops answering and drops the
   * candidates.
   */
  export function serveWorkerFeed(port: WorkerFeedPort, setup: () => BitFeed | Promise<BitFeed>): () => void;
  /**
   * Composes in the worker on `port`, where `serveWorkerFeed` answers. `port`
   * may be a function that makes it (`() => new Worker(...)`), so a browser
   * without workers reaches `options.fallback` instead of throwing.
   */
  export function createWorkerFeed(port: WorkerFeedPort | (() => WorkerFeedPort) | null | undefined, options?: WorkerFeedOptions): WorkerFeed;
}

declare namespace __providers_standard {
  import ProviderRegistry = __registry_index.ProviderRegistry;
  import BitFeedContext = __types.BitFeedContext;
  import Constraint = __types.Constraint;
  import Filter = __types.Filter;
  import PostProcessor = __types.PostProcessor;
  import PreferenceProfile = __types.PreferenceProfile;
  import Scorer = __types.Scorer;
  import SourceProvider = __types.SourceProvider;
  /**
   * Where a viewer's preference profile travels.
   *
   * Deliberately in the *context*, never in the recipe: a recipe is publishable
   * and forkable (§26), and a viewer's interest profile is private state (§41).
   * Putting the profile in the recipe would make sharing a feed mean sharing what
   * you like.
   */
  export const PREFERENCE_CONTEXT_KEY = "bitfeed:preferences";
  export function readPreferenceProfile(context: BitFeedContext): PreferenceProfile;
  /**
   * `bitfeed.input` — yields the candidates handed straight to `compose()`.
   *
   * This is what makes §1's `compose({candidates, context, recipe})` work without
   * a special case in the executor: supplied candidates enter through an ordinary
   * source and pass through every stage exactly like sourced ones.
   */
  export const inputSource: SourceProvider;
  /**
   * `bitfeed.recency` — exponential freshness decay.
   *
   * `params.field` (default `createdAt`) is the timestamp path; `params.halfLife`
   * is in seconds (default one day). Scores land in (0, 1]. Because the decay is
   * strictly monotonic in age, using this as the only scorer produces an exactly
   * chronological feed for any half-life.
   */
  export const recencyScorer: Scorer;
  /**
   * `bitfeed.random` — seeded exploration noise (§45, §48).
   *
   * Uniform in [0, 1), derived from the run seed and the candidate id, so it is
   * stable for a given seed and uncorrelated between candidates. Weight it low
   * and it jitters ties; weight it high and the feed becomes a shuffle.
   */
  export const randomScorer: Scorer;
  /**
   * `bitfeed.preference` — scores a candidate against the viewer's profile
   * (§33–§36).
   *
   * Sums the profile weight of every key the candidate carries at
   * `params.field` (default `topics`), then clamps to [-1, 1]. Summing is the
   * point: an item tagged both `bitcoin +0.9` and `politics -0.4` still scores
   * positive, which is what makes soft disinterest more expressive than a mute
   * (§36).
   *
   * `params.scale: "unit"` maps the result onto [0, 1] instead: -1 becomes 0,
   * +1 becomes 1, and a candidate with no matching key scores 0.5, neutral. That
   * is the scale to use beside scorers that never go negative, so "no view"
   * sits halfway between "more of this" and "less of this".
   *
   * When the sum is positive, `metadata.key` names the matched key with the
   * highest weight (ties to the first in the candidate's order), so a recipe's
   * `reason` can say which one: `"tagged #{key}, which you like"`.
   */
  export const preferenceScorer: Scorer;
  /**
   * `bitfeed.listOrder` — scores by position in a list (§16).
   *
   * Reads a zero-based position at `params.rank` (default `rank`) and the
   * list's length at `params.total` (default `total`): the first item scores 1,
   * the last 0, evenly between. A one-item list scores 1. A candidate with no
   * position scores `params.missing` (default 0). Where the order comes from (a
   * curator's list, a saved list, an editor's pick) is the application's.
   */
  export const listOrderScorer: Scorer;
  /**
   * `bitfeed.hasKey` — keeps candidates carrying a key at `params.field`
   * (default `topics`): `params.key`, or any of `params.keys`. Exact match,
   * so normalize keys before they reach the engine. With no key configured it
   * keeps nothing: a filter told to look for nothing has found nothing.
   */
  export const hasKeyFilter: Filter;
  /**
   * `bitfeed.fieldScore` — maps a field's value to a score through a table.
   *
   * `params.field` names the field; `params.table` maps each value (as a
   * string: `"true"`, `"low"`, `"3"`) to a score; a value not in the table, or a
   * missing field, scores `params.default` (default 0). `metadata.key` carries
   * the value, so a recipe's `reason` can name it. What the values mean (a
   * device fit, a comfort rating, a stock level) is the application's.
   */
  export const fieldScoreScorer: Scorer;
  /**
   * `bitfeed.fieldMatch` — keeps candidates whose field matches.
   *
   * `params.equals` (one value) or `params.in` (any of several) compare the
   * field's value as a string, so `true`, `"true"` and the boolean field all
   * agree. With neither, a candidate passes when it has the field at all.
   * `params.not: true` inverts the answer, so `{ field: "intensity", in:
   * ["high"], not: true }` keeps everything not marked high, including what has
   * no mark.
   */
  export const fieldMatchFilter: Filter;
  /**
   * `bitfeed.exclude` — hard exclusions and active snoozes (§35, §37).
   *
   * Separate from `bitfeed.preference` on purpose. A hard exclusion happens
   * before ranking and no score can rescue it; a negative *preference* is a
   * ranking input. Collapsing the two would turn every "less of this" into
   * "never this", which §35 explicitly says are not the same thing.
   */
  export const excludeFilter: Filter;
  /**
   * `bitfeed.signal` — turns an evaluated signal into a score (§11, §15).
   *
   * `params.signal` names the signal provider whose value to read. Signals are
   * measurements; this is what lets a recipe say how much a measurement should
   * matter, without the signal provider having to guess.
   *
   * `params.cap` (default 1) is the value that maps to a score of 1, so an
   * unbounded signal — a watch count, a dwell time in seconds — can be weighted
   * sensibly. `params.log: true` applies logarithmic scaling first, which is the
   * §75 anti-gaming primitive for any signal a candidate's author can inflate.
   * `params.missing` (default 0) is the score for a candidate the signal never
   * evaluated.
   */
  export const signalScorer: Scorer;
  /**
   * `bitfeed.signalThreshold` — eligibility by measured value (§11, §13).
   *
   * `params.signal` names the signal; `params.min` and `params.max` bound it.
   * `params.requireMeasured` (default false) decides what an unevaluated
   * candidate means — by default it passes, because a signal that failed to
   * measure has not established ineligibility, the same reasoning the executor
   * applies to a filter that throws.
   */
  export const signalThresholdFilter: Filter;
  /**
   * `bitfeed.maxPerKey` — the generic diversity constraint (§46).
   *
   * `params.field` names any key (creator, seller, franchise, publisher, relay);
   * `params.max` (default 2) is how many may appear within `params.window`
   * (default 10) consecutive positions. Items over the cap are deferred to the
   * next position where they fit, not dropped — a viewer with only three creators
   * in their follows should still get a feed.
   *
   * `params.drop: true` discards them instead, for surfaces where repetition is
   * worse than a short feed.
   */
  export const maxPerKeyConstraint: Constraint;
  /**
   * `bitfeed.sessionFatigue` — temporary repetition penalties (§47).
   *
   * The Nth appearance of a key within the page has its score multiplied by
   * `params.decay` (default 0.6) raised to N. It fades fast and never touches
   * the viewer's stated preferences — fatigue is about "enough of this for now",
   * not "I don't like this" (§47).
   *
   * It demotes in place rather than re-sorting: items it doesn't penalize keep
   * the order they arrived in (the mix's interleaving, its shares, a fill lane
   * last), and a penalized item moves later only past the unpenalized items
   * after it that now outscore it. On a list ranked by score alone that is the
   * same order a re-sort gives, but for exact ties. Filler from a fill lane
   * (§16) never passes a demoted item: it takes a place only when the other
   * lanes ran short, and a demoted item is still one of theirs.
   *
   * The reason names what repeated: "repeated author penalty" on `author`,
   * "repeated hashtags penalty" on `hashtags`. The field's last dotted segment
   * is used as written, except that `topics` reads "topic", as the default
   * field `topic` does. A recipe that wants other words gives `params.label`
   * ("repeated hashtag penalty"): core names no domain's plurals itself (§86).
   */
  export function fatigueLabel(field: string): string;
  export const sessionFatigueConstraint: Constraint;
  /**
   * `bitfeed.dedupe` — collapses items sharing a key (§20).
   *
   * Candidate ids are already unique, so this is for the *other* kind of
   * duplicate: the same article at two URLs, the same video reposted, three
   * listings of one product. Keeps the highest-ranked item per key.
   */
  export const dedupePostProcessor: PostProcessor;
  /** Every portable provider, keyed by id. */
  export const STANDARD_PROVIDERS: {
      readonly sources: {
          readonly "bitfeed.input": SourceProvider<unknown>;
      };
      readonly scorers: {
          readonly "bitfeed.recency": Scorer;
          readonly "bitfeed.random": Scorer;
          readonly "bitfeed.preference": Scorer;
          readonly "bitfeed.signal": Scorer;
          readonly "bitfeed.listOrder": Scorer;
          readonly "bitfeed.fieldScore": Scorer;
      };
      readonly filters: {
          readonly "bitfeed.exclude": Filter;
          readonly "bitfeed.signalThreshold": Filter;
          readonly "bitfeed.hasKey": Filter;
          readonly "bitfeed.fieldMatch": Filter;
      };
      readonly constraints: {
          readonly "bitfeed.maxPerKey": Constraint;
          readonly "bitfeed.sessionFatigue": Constraint;
      };
      readonly postProcessors: {
          readonly "bitfeed.dedupe": PostProcessor;
      };
  };
  /**
   * Registers the portable providers. Applications call this to make the
   * `bitfeed.*` namespace available; nothing registers implicitly, because a
   * provider an application did not ask for is a capability it did not audit.
   */
  export function registerStandardProviders(registry: ProviderRegistry, options?: {
      overwrite?: boolean;
  }): ProviderRegistry;
}

declare namespace __providers_fields {
  /**
   * Field access for the portable `bitfeed.*` providers.
   *
   * These providers have to reach into candidates they know nothing about — a
   * diversity constraint keyed on "creator" must work whether that lives at
   * `metadata.creator`, `value.pubkey`, or `value.seller.id` (§46). So they take
   * a field *path* from the recipe and resolve it here, rather than Core growing
   * an opinion about where a creator is stored.
   */
  import BitFeedCandidate = __types.BitFeedCandidate;
  /**
   * Resolves a dotted field path against a candidate.
   *
   * An explicit `metadata.` or `value.` prefix targets that side directly.
   * Otherwise metadata is tried first, then value — enrichers write to metadata
   * (§12), so an enriched field should win over whatever the raw object carried.
   */
  export function readField(candidate: BitFeedCandidate, field: string): unknown;
  /** A field read as a grouping key, or null when it is absent or not scalar. */
  export function readKey(candidate: BitFeedCandidate, field: string): string | null;
  /**
   * A field read as a set of keys — a candidate's topics, hashtags, categories,
   * or genres. Accepts a single scalar or an array of them, so `"bitcoin"` and
   * `["bitcoin"]` behave the same.
   */
  export function readKeys(candidate: BitFeedCandidate, field: string): string[];
  /** A field read as a unix-seconds timestamp, or null. */
  export function readTimestamp(candidate: BitFeedCandidate, field: string): number | null;
  /** Reads a numeric parameter, falling back when absent or unusable. */
  export function numberParam(params: Record<string, unknown>, key: string, fallback: number): number;
  /** Reads a string parameter, falling back when absent or unusable. */
  export function stringParam(params: Record<string, unknown>, key: string, fallback: string): string;
  /**
   * Reads an evaluated signal value (§11).
   *
   * Signals are keyed by provider id, and provider ids contain dots — so a dotted
   * field path would split `app.watchCompletion` into a two-level lookup and find
   * nothing. This indexes the signals object directly instead.
   */
  export function readSignal(candidate: BitFeedCandidate, signalId: string): number | null;
}

declare namespace __providers_index {
  export import PREFERENCE_CONTEXT_KEY = __providers_standard.PREFERENCE_CONTEXT_KEY;
  export import STANDARD_PROVIDERS = __providers_standard.STANDARD_PROVIDERS;
  export import dedupePostProcessor = __providers_standard.dedupePostProcessor;
  export import excludeFilter = __providers_standard.excludeFilter;
  export import inputSource = __providers_standard.inputSource;
  export import maxPerKeyConstraint = __providers_standard.maxPerKeyConstraint;
  export import preferenceScorer = __providers_standard.preferenceScorer;
  export import randomScorer = __providers_standard.randomScorer;
  export import readPreferenceProfile = __providers_standard.readPreferenceProfile;
  export import recencyScorer = __providers_standard.recencyScorer;
  export import registerStandardProviders = __providers_standard.registerStandardProviders;
  export import sessionFatigueConstraint = __providers_standard.sessionFatigueConstraint;
  export import signalScorer = __providers_standard.signalScorer;
  export import signalThresholdFilter = __providers_standard.signalThresholdFilter;
  export import numberParam = __providers_fields.numberParam;
  export import readField = __providers_fields.readField;
  export import readKey = __providers_fields.readKey;
  export import readKeys = __providers_fields.readKeys;
  export import readSignal = __providers_fields.readSignal;
  export import readTimestamp = __providers_fields.readTimestamp;
  export import stringParam = __providers_fields.stringParam;
}

declare namespace __presets_index {
  /**
   * Standard recipes (§77, §78).
   *
   * These are *recipes*, not engine modes. Nothing in the executor knows they
   * exist, they use only the portable `bitfeed.*` namespace, and every component
   * in them is replaceable. There is deliberately no canonical "BitFeed
   * algorithm" for them to be (§77).
   *
   * They exist as examples and as sane starting points to fork (§65). An
   * application's own recipes (`bitvid.for-you`, `bitroad.discovery`) will be
   * richer, and that distinction should stay visible (§78).
   */
  import FeedRecipe = __recipe_types.FeedRecipe;
  export interface PresetOptions {
      /** Source to draw candidates from. Defaults to `bitfeed.input` (§1). */
      source?: string;
      /** Timestamp field for recency scoring. */
      timestampField?: string;
      /** Key used for diversity constraints — creator, seller, author, publisher. */
      diversityField?: string;
      /** Topic/category field for preference matching and fatigue. */
      topicField?: string;
      /** Signal id under `candidate.metadata.signals` carrying a quality/engagement
       *  measure the app supplies, used by `trendingRecipe`. Whatever the app puts
       *  there — a confidence-damped rating, a zap count, a review score — is the
       *  app's call; the recipe only says "lift recency by it". */
      qualitySignal?: string;
      limit?: number;
  }
  /**
   * Pure reverse-chronological. `bitfeed.recency` decays strictly with age, so a
   * single recency scorer *is* a chronological ordering, whatever the half-life.
   */
  export function chronologicalRecipe(options?: PresetOptions): FeedRecipe;
  /**
   * Freshness plus stated interests, with a little exploration and a diversity
   * cap. A reasonable default home feed for an application that has not yet
   * defined its own signals.
   */
  export function balancedRecipe(options?: PresetOptions): FeedRecipe;
  /**
   * Exploration-forward: seeded randomness leads, freshness supports, and both
   * creator and topic repetition are held down hard. Still deterministic for a
   * given seed — "adventurous" does not mean "unreproducible" (§45).
   */
  export function discoveryRecipe(options?: PresetOptions): FeedRecipe;
  /**
   * Freshness lifted by a quality/engagement signal the application supplies —
   * "trending" without a canonical trending algorithm (§77). Recency leads so a
   * dead-but-highly-rated item can't sit at the top forever; the `quality` signal
   * (read from `candidate.metadata.signals`) rewards the good ones among the
   * recent. The signal is deliberately the app's to compute: a raw star average
   * lets one 5★ review beat a hundred 4★ ones, so an app will usually feed a
   * confidence-damped value (a Bayesian/Wilson score) rather than the mean — see
   * docs/recipes.md "Cookbook".
   */
  export function trendingRecipe(options?: PresetOptions): FeedRecipe;
  /**
   * Options for the shelf and sort recipes below. Everything is optional; the
   * defaults are the first consumer's (BitPortal's lobby and Cyberspace's Feed
   * arm), so a recipe built with none ranks as that application does.
   */
  export interface ShelfOptions {
      /** Recency half-life, in seconds. */
      halfLife?: number;
      /** An explicit seed, so a shelf with exploration reads the same all day (§45). */
      seed?: string;
      /**
       * The explanation line per scorer, by provider id, in place of the
       * defaults: `{ "bitfeed.recency": "it is new" }`. `{key}` and `""` work as
       * for any `params.reason`.
       */
      reasons?: Record<string, string>;
      limit?: number;
  }
  /**
   * A list's own order, nudged towards what the viewer likes, with a little
   * variety: `bitfeed.listOrder` 0.35, `bitfeed.preference` (unit scale) 0.4,
   * `bitfeed.random` 0.1. An application adds its own scorers beside these
   * (weights are relative, so appending `{ provider: "bitfeed.fieldScore",
   * weight: 0.15, … }` gives the 0.35 / 0.4 / 0.15 / 0.1 split BitPortal's
   * "Good places to start" uses). Candidates carry `rank` and `total`
   * (`bitfeed.listOrder`) and `topics`; the viewer's likes are the context's
   * preference profile, never the recipe's (§41).
   */
  export function listShelfRecipe(options?: ShelfOptions): FeedRecipe;
  /**
   * Everything carrying one key at `topics` (a hashtag the viewer asked for more
   * of), newest first: `bitfeed.hasKey` and `bitfeed.recency` (half-life 30 days
   * by default).
   */
  export function keyShelfRecipe(key: string, options?: ShelfOptions): FeedRecipe;
  /**
   * The viewer's tastes, then how new: `bitfeed.preference` (unit scale) 0.85
   * and `bitfeed.recency` 0.15 (half-life 60 days by default), recency only
   * breaking near-ties and saying nothing about itself.
   */
  export function tasteRecipe(options?: ShelfOptions): FeedRecipe;
  /** The shipped presets, by name. */
  export const PRESETS: {
      readonly chronological: typeof chronologicalRecipe;
      readonly trending: typeof trendingRecipe;
      readonly balanced: typeof balancedRecipe;
      readonly discovery: typeof discoveryRecipe;
  };
  export type PresetName = keyof typeof PRESETS;
}

declare namespace __util_hash {
  export function sha256Hex(input: string | Uint8Array): string;
  /** RFC 8785 canonical JSON. Throws on values JCS cannot represent. */
  export function canonicalJson(value: unknown): string;
  /**
   * The stable identity of an object graph. Prefixed with the algorithm so a
   * stored hash stays self-describing if BitFeed ever adds a second one.
   */
  export function hashObject(value: unknown): string;
}

declare namespace __index {
  /**
   * @bitfeed/core — a headless, application-defined composition engine.
   *
   * Core knows how to source, enrich, filter, score, mix, constrain, insert,
   * order, and explain candidates. It does not know what a candidate *is*, what
   * makes one good, or what should appear first. Those belong to the providers an
   * application registers and the recipes it writes (§92: primitives, not
   * opinions).
   */
  export import ENGINE_VERSION = __version.ENGINE_VERSION;
  export import RECIPE_SPEC = __version.RECIPE_SPEC;
  export import BitFeedCandidate = __types.BitFeedCandidate;
  export import BitFeedContext = __types.BitFeedContext;
  export import BitFeedDiagnostics = __types.BitFeedDiagnostics;
  export import DropReason = __types.DropReason;
  export import BitFeedItem = __types.BitFeedItem;
  export import BitFeedReceipt = __types.BitFeedReceipt;
  export import BitFeedResult = __types.BitFeedResult;
  export import BitFeedStage = __types.BitFeedStage;
  export import CacheAdapter = __types.CacheAdapter;
  export import Constraint = __types.Constraint;
  export import Enricher = __types.Enricher;
  export import FeedReason = __types.FeedReason;
  export import Filter = __types.Filter;
  export import InsertProvider = __types.InsertProvider;
  export import InsertRequest = __types.InsertRequest;
  export import Logger = __types.Logger;
  export import Normalizer = __types.Normalizer;
  export import Placement = __types.Placement;
  export import PlacementType = __types.PlacementType;
  export import PolicyDecision = __types.PolicyDecision;
  export import PolicyEffect = __types.PolicyEffect;
  export import PolicyProvider = __types.PolicyProvider;
  export import PostProcessor = __types.PostProcessor;
  export import PreferenceProfile = __types.PreferenceProfile;
  export import PreferenceResolver = __types.PreferenceResolver;
  export import ProviderParams = __types.ProviderParams;
  export import RankedCandidate = __types.RankedCandidate;
  export import ScoreResult = __types.ScoreResult;
  export import ScoreBreakdown = __types.ScoreBreakdown;
  export import Scorer = __types.Scorer;
  export import SignalProvider = __types.SignalProvider;
  export import SignalResult = __types.SignalResult;
  export import SourceInput = __types.SourceInput;
  export import SourceProvider = __types.SourceProvider;
  export import SourceResult = __types.SourceResult;
  export import StageDiagnostic = __types.StageDiagnostic;
  export import WorkingCandidate = __types.WorkingCandidate;
  export import BITFEED_STAGES = __types.BITFEED_STAGES;
  export import SIGNAL_METADATA_KEY = __types.SIGNAL_METADATA_KEY;
  export import BitFeedError = __errors.BitFeedError;
  export import MissingCapabilityError = __errors.MissingCapabilityError;
  export import ProviderError = __errors.ProviderError;
  export import RecipeValidationError = __errors.RecipeValidationError;
  export import BitFeedErrorCode = __errors.BitFeedErrorCode;
  export import ProviderRegistry = __registry_index.ProviderRegistry;
  export import PROVIDER_KINDS = __registry_index.PROVIDER_KINDS;
  export import createRegistry = __registry_index.createRegistry;
  export import CapabilityResolution = __registry_index.CapabilityResolution;
  export import ProviderKind = __registry_index.ProviderKind;
  export import RegisterOptions = __registry_index.RegisterOptions;
  export import RegistrySnapshot = __registry_index.RegistrySnapshot;
  export import forkRecipe = __recipe_index.forkRecipe;
  export import hashRecipe = __recipe_index.hashRecipe;
  export import isValidProviderId = __recipe_index.isValidProviderId;
  export import parseRecipe = __recipe_index.parseRecipe;
  export import parseRecipeJson = __recipe_index.parseRecipeJson;
  export import providerNamespace = __recipe_index.providerNamespace;
  export import recipeLanes = __recipe_index.recipeLanes;
  export import recipeProviders = __recipe_index.recipeProviders;
  export import recipeWarnings = __recipe_index.recipeWarnings;
  export import sourceLane = __recipe_index.sourceLane;
  export import validateRecipe = __recipe_index.validateRecipe;
  export import FeedRecipe = __recipe_index.FeedRecipe;
  export import InsertEntry = __recipe_index.InsertEntry;
  export import MixEntry = __recipe_index.MixEntry;
  export import ParsedRecipe = __recipe_index.ParsedRecipe;
  export import PolicyEntry = __recipe_index.PolicyEntry;
  export import ProviderEntry = __recipe_index.ProviderEntry;
  export import RecipeFork = __recipe_index.RecipeFork;
  export import ScorerEntry = __recipe_index.ScorerEntry;
  export import SetOpEntry = __recipe_index.SetOpEntry;
  export import SourceEntry = __recipe_index.SourceEntry;
  export import BitFeed = __pipeline_index.BitFeed;
  export import createBitFeed = __pipeline_index.createBitFeed;
  export import explainItem = __pipeline_index.explainItem;
  export import explanationRows = __pipeline_index.explanationRows;
  export import formatExplanation = __pipeline_index.formatExplanation;
  export import BitFeedOptions = __pipeline_index.BitFeedOptions;
  export import ComposeRequest = __pipeline_index.ComposeRequest;
  export import EnforceOptions = __pipeline_index.EnforceOptions;
  export import EnforcedEntry = __pipeline_index.EnforcedEntry;
  export import ExplanationRow = __pipeline_index.ExplanationRow;
  export import FormatExplanationOptions = __pipeline_index.FormatExplanationOptions;
  export import RUNTIME_KEYS = __pipeline_index.RUNTIME_KEYS;
  export import applySetOps = __pipeline_index.applySetOps;
  export import insertionSlots = __pipeline_index.insertionSlots;
  export import liveLanes = __pipeline_index.liveLanes;
  export import mixLanes = __pipeline_index.mixLanes;
  export import normalizeRatios = __pipeline_index.normalizeRatios;
  export import rankDeterministically = __pipeline_index.rankDeterministically;
  export import runtimeExploration = __pipeline_index.runtimeExploration;
  export import runtimeSeed = __pipeline_index.runtimeSeed;
  export import weaveInserts = __pipeline_index.weaveInserts;
  export import withRuntime = __pipeline_index.withRuntime;
  export import LaneMap = __pipeline_index.LaneMap;
  export import MixInput = __pipeline_index.MixInput;
  export import PlacedInsert = __pipeline_index.PlacedInsert;
  export import RuntimeInfo = __pipeline_index.RuntimeInfo;
  export import buildSeed = __random_index.buildSeed;
  export import createSeededRandom = __random_index.createSeededRandom;
  export import seededShuffle = __random_index.seededShuffle;
  export import SeedParts = __random_index.SeedParts;
  export import SeededRandom = __random_index.SeededRandom;
  export import MemoryCache = __cache_index.MemoryCache;
  export import NullCache = __cache_index.NullCache;
  export import MemoryCacheOptions = __cache_index.MemoryCacheOptions;
  export import CURSOR_SEEN_LIMIT = __cursor_index.CURSOR_SEEN_LIMIT;
  export import CURSOR_VERSION = __cursor_index.CURSOR_VERSION;
  export import advanceCursor = __cursor_index.advanceCursor;
  export import decodeCursor = __cursor_index.decodeCursor;
  export import encodeCursor = __cursor_index.encodeCursor;
  export import CursorState = __cursor_index.CursorState;
  export import createWorkerFeed = __worker_index.createWorkerFeed;
  export import serveWorkerFeed = __worker_index.serveWorkerFeed;
  export import WorkerCandidateChange = __worker_index.WorkerCandidateChange;
  export import WorkerComposeRequest = __worker_index.WorkerComposeRequest;
  export import WorkerFeed = __worker_index.WorkerFeed;
  export import WorkerFeedOptions = __worker_index.WorkerFeedOptions;
  export import WorkerFeedPort = __worker_index.WorkerFeedPort;
  export import providers = __providers_index;
  export import presets = __presets_index;
  export import canonicalJson = __util_hash.canonicalJson;
  export import hashObject = __util_hash.hashObject;
  export import sha256Hex = __util_hash.sha256Hex;
}

export import BITFEED_STAGES = __index.BITFEED_STAGES;
export import BitFeed = __index.BitFeed;
export import BitFeedCandidate = __index.BitFeedCandidate;
export import BitFeedContext = __index.BitFeedContext;
export import BitFeedDiagnostics = __index.BitFeedDiagnostics;
export import BitFeedError = __index.BitFeedError;
export import BitFeedErrorCode = __index.BitFeedErrorCode;
export import BitFeedItem = __index.BitFeedItem;
export import BitFeedOptions = __index.BitFeedOptions;
export import BitFeedReceipt = __index.BitFeedReceipt;
export import BitFeedResult = __index.BitFeedResult;
export import BitFeedStage = __index.BitFeedStage;
export import CURSOR_SEEN_LIMIT = __index.CURSOR_SEEN_LIMIT;
export import CURSOR_VERSION = __index.CURSOR_VERSION;
export import CacheAdapter = __index.CacheAdapter;
export import CapabilityResolution = __index.CapabilityResolution;
export import ComposeRequest = __index.ComposeRequest;
export import Constraint = __index.Constraint;
export import CursorState = __index.CursorState;
export import DropReason = __index.DropReason;
export import ENGINE_VERSION = __index.ENGINE_VERSION;
export import EnforceOptions = __index.EnforceOptions;
export import EnforcedEntry = __index.EnforcedEntry;
export import Enricher = __index.Enricher;
export import ExplanationRow = __index.ExplanationRow;
export import FeedReason = __index.FeedReason;
export import FeedRecipe = __index.FeedRecipe;
export import Filter = __index.Filter;
export import FormatExplanationOptions = __index.FormatExplanationOptions;
export import InsertEntry = __index.InsertEntry;
export import InsertProvider = __index.InsertProvider;
export import InsertRequest = __index.InsertRequest;
export import LaneMap = __index.LaneMap;
export import Logger = __index.Logger;
export import MemoryCache = __index.MemoryCache;
export import MemoryCacheOptions = __index.MemoryCacheOptions;
export import MissingCapabilityError = __index.MissingCapabilityError;
export import MixEntry = __index.MixEntry;
export import MixInput = __index.MixInput;
export import Normalizer = __index.Normalizer;
export import NullCache = __index.NullCache;
export import PROVIDER_KINDS = __index.PROVIDER_KINDS;
export import ParsedRecipe = __index.ParsedRecipe;
export import PlacedInsert = __index.PlacedInsert;
export import Placement = __index.Placement;
export import PlacementType = __index.PlacementType;
export import PolicyDecision = __index.PolicyDecision;
export import PolicyEffect = __index.PolicyEffect;
export import PolicyEntry = __index.PolicyEntry;
export import PolicyProvider = __index.PolicyProvider;
export import PostProcessor = __index.PostProcessor;
export import PreferenceProfile = __index.PreferenceProfile;
export import PreferenceResolver = __index.PreferenceResolver;
export import ProviderEntry = __index.ProviderEntry;
export import ProviderError = __index.ProviderError;
export import ProviderKind = __index.ProviderKind;
export import ProviderParams = __index.ProviderParams;
export import ProviderRegistry = __index.ProviderRegistry;
export import RECIPE_SPEC = __index.RECIPE_SPEC;
export import RUNTIME_KEYS = __index.RUNTIME_KEYS;
export import RankedCandidate = __index.RankedCandidate;
export import RecipeFork = __index.RecipeFork;
export import RecipeValidationError = __index.RecipeValidationError;
export import RegisterOptions = __index.RegisterOptions;
export import RegistrySnapshot = __index.RegistrySnapshot;
export import RuntimeInfo = __index.RuntimeInfo;
export import SIGNAL_METADATA_KEY = __index.SIGNAL_METADATA_KEY;
export import ScoreBreakdown = __index.ScoreBreakdown;
export import ScoreResult = __index.ScoreResult;
export import Scorer = __index.Scorer;
export import ScorerEntry = __index.ScorerEntry;
export import SeedParts = __index.SeedParts;
export import SeededRandom = __index.SeededRandom;
export import SetOpEntry = __index.SetOpEntry;
export import SignalProvider = __index.SignalProvider;
export import SignalResult = __index.SignalResult;
export import SourceEntry = __index.SourceEntry;
export import SourceInput = __index.SourceInput;
export import SourceProvider = __index.SourceProvider;
export import SourceResult = __index.SourceResult;
export import StageDiagnostic = __index.StageDiagnostic;
export import WorkerCandidateChange = __index.WorkerCandidateChange;
export import WorkerComposeRequest = __index.WorkerComposeRequest;
export import WorkerFeed = __index.WorkerFeed;
export import WorkerFeedOptions = __index.WorkerFeedOptions;
export import WorkerFeedPort = __index.WorkerFeedPort;
export import WorkingCandidate = __index.WorkingCandidate;
export import advanceCursor = __index.advanceCursor;
export import applySetOps = __index.applySetOps;
export import buildSeed = __index.buildSeed;
export import canonicalJson = __index.canonicalJson;
export import createBitFeed = __index.createBitFeed;
export import createRegistry = __index.createRegistry;
export import createSeededRandom = __index.createSeededRandom;
export import createWorkerFeed = __index.createWorkerFeed;
export import decodeCursor = __index.decodeCursor;
export import encodeCursor = __index.encodeCursor;
export import explainItem = __index.explainItem;
export import explanationRows = __index.explanationRows;
export import forkRecipe = __index.forkRecipe;
export import formatExplanation = __index.formatExplanation;
export import hashObject = __index.hashObject;
export import hashRecipe = __index.hashRecipe;
export import insertionSlots = __index.insertionSlots;
export import isValidProviderId = __index.isValidProviderId;
export import liveLanes = __index.liveLanes;
export import mixLanes = __index.mixLanes;
export import normalizeRatios = __index.normalizeRatios;
export import parseRecipe = __index.parseRecipe;
export import parseRecipeJson = __index.parseRecipeJson;
export import presets = __index.presets;
export import providerNamespace = __index.providerNamespace;
export import providers = __index.providers;
export import rankDeterministically = __index.rankDeterministically;
export import recipeLanes = __index.recipeLanes;
export import recipeProviders = __index.recipeProviders;
export import recipeWarnings = __index.recipeWarnings;
export import runtimeExploration = __index.runtimeExploration;
export import runtimeSeed = __index.runtimeSeed;
export import seededShuffle = __index.seededShuffle;
export import serveWorkerFeed = __index.serveWorkerFeed;
export import sha256Hex = __index.sha256Hex;
export import sourceLane = __index.sourceLane;
export import validateRecipe = __index.validateRecipe;
export import weaveInserts = __index.weaveInserts;
export import withRuntime = __index.withRuntime;
