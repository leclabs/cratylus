// A rule is the concept of design/model/context-engineering/rule.md, its one home. A
// ruleset is a named set of rules offered together at install, taken whole or rule
// by rule.
//
// Both are harness-agnostic data. The canon carries its rulesets on its plugin; an
// install places the rules chosen from them, and a harness adapter renders each
// placed rule to the file its harness loads in every session. Each field's comment
// names its reader, because each is context one agent writes for another.

/** One rule: its statement, and why it holds where its name does not carry that. */
export interface Rule {
  /**
   * The rule's name, unique across the plugin set's rulesets. Read by the product
   * owner, who chooses the rule by it at install, and by the harness, which loads
   * the rule under it.
   */
  readonly name: string;
  /**
   * The one line an install shows when offering the rule. Read by the product owner
   * choosing at install; the harness also carries it as the rule file's description.
   */
  readonly description: string;
  /** The rule, stated by its Cratylic name, positively. Read by every agent in every session: the harness loads each placed rule into each one. */
  readonly statement: string;
  /**
   * Why the rule holds, only where its name does not carry it; absent otherwise.
   * Read by every agent in every session, attached to its statement.
   */
  readonly why?: string;
}

/** A named set of rules offered together at install, taken whole or rule by rule. */
export interface Ruleset {
  /** The ruleset's name. Unique in the plugin set. Read by the product owner choosing at install. */
  readonly name: string;
  /** The one line an install shows when offering the ruleset. Read by the product owner choosing at install. */
  readonly description: string;
  /** The ruleset's rules, in order. Read by install, which offers the collection to the product owner; each rule is then read as its own fields say. */
  readonly rules: readonly Rule[];
}
