// AUTO-GENERATED - do not edit.
/**
 * An upgrade an item gives its holder, Aghanim's Scepter's or Aghanim's Shard's, for good or for
 * some rounds of the Dark Carnival.
 */
interface IItemUpgrade {
	/** `MODIFIER_PROPERTY_IS_SCEPTER` or `MODIFIER_PROPERTY_IS_SHARD`. */
	readonly Property: EModifierfunction
	/** The item's special value counting the rounds it lasts; `""` where it lasts for good. */
	readonly Rounds: string
}
