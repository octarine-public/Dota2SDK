// AUTO-GENERATED - do not edit.
/**
 * A bonus an item gives under a property the game takes the largest of instead of adding up
 * (`MODIFIER_PROPERTY_*_UNIQUE`): the same property from another item adds nothing below it.
 */
interface IUniqueBonus {
	/** What the bonus adds to, one of the game's `MODIFIER_PROPERTY_*_UNIQUE`. */
	readonly Property: EModifierfunction
	/** The item's special value giving it to a ranged unit; `""` where a ranged unit gets none. */
	readonly Ranged: string
	/** The item's special value giving it to a melee unit; `""` where a melee unit gets none. */
	readonly Melee: string
}
