// AUTO-GENERATED - do not edit.
/**
 * Every affix of the Dark Carnival, whatever its name (`item_dark_carnival_affix_…`). One that
 * improves an ability or a relic names it in its data, with the amount at each of its levels.
 * @example
 * const improves = hero.Spells.some(spell => spell !== undefined && affix.Changes(spell.Name))
 */
declare class item_dark_carnival_affix extends Item {
	/** The ability ID of the eldritch affix it carries; -1 for none. */
	public readonly EldritchAffixID: number
	/** The eldritch affix's name; `undefined` while {@link EldritchAffixID} names none. */
	public get EldritchAffixName(): Nullable<string>
	/** The modifier it does what it does through (`AbilityData.AffixModifierName`). */
	public get ModifierName(): string
	/**
	 * The pool it comes from (`AbilityData.AffixPool`): `Item`, `Eldritch`…; empty for an affix
	 * of an ability or a relic.
	 */
	public get Pool(): string
	/** Whether it changes a value of the ability or item `abilityName`. */
	public Changes(abilityName: string): boolean
	/**
	 * How much it changes the value `valueName` of the ability or item `abilityName` at its
	 * level, an amplifier in the same item aside; 0 for a value it does not change.
	 */
	public GetValueChange(abilityName: string, valueName: string): number
}
