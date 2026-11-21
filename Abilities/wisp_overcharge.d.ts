// AUTO-GENERATED - do not edit.
/**
 * Overcharge: attack speed, spell amplification and regeneration on Io for `duration` - and on the
 * ally his Tether binds.
 */
declare class wisp_overcharge extends Ability implements IBuff {
	public readonly BuffModifierName = "modifier_wisp_overcharge"
	public IsBuff(): this is IBuff
	/**
	 * Its attack speed and spell amplification serve the fight Io opens: it is cast as the fight
	 * begins, not held as a buff until he walks into attack range.
	 */
	public get IsCombatBuff(): boolean
}
