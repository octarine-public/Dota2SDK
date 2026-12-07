// AUTO-GENERATED - do not edit.
/**
 * Groove: a stack for each song Largo strums on the beat of Amphibian Rhapsody, up to
 * `max_stacks`; gone `stack_duration` after the rhapsody is off. Each stack is armor here and a
 * cut of the songs' mana costs, which the songs take themselves (`largo_song_extends.BaseManaCost`).
 */
declare class modifier_largo_groovin extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/**
	 * Armor it gives, Amphibian Rhapsody's `armor_per_stack` for each stack, paired with whether it
	 * is switched off: never.
	 */
	public GetBonusPhysicalArmor(): [number, boolean]
	public get IsPurgable(): boolean
}
