// AUTO-GENERATED - do not edit.
/**
 * The Admiral's Rum: Ghostship's on the allies it passes, and Kunkka's own as his innate pours it
 * on him, with its own share and duration. Of the damage its bearer takes it holds back the share
 * its incoming damage says (`ghostship_absorb`, times `rum_factor` for Ghostship's); as it ends
 * with its bearer alive, its hangover (`modifier_kunkka_ghost_ship_damage_delay`) takes what it
 * held, cut to a whole number, off over the rum's duration. What it holds is reckoned from the
 * damage seen getting through, which the game rounds up: a little more than the server holds.
 */
declare class modifier_kunkka_ghost_ship_damage_absorb extends Modifier implements IBuff, IShield {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public readonly ShieldModifierName: string
	public IsBuff(): this is IBuff
	public IsShield(): this is IShield
	public get IsPurgable(): boolean
	/** Whether any bearer is watched: a rum on it now, or one whose hangover has not come yet. */
	public static get Watching(): boolean
	/** Notes `damage` the game reports the unit of index `index` taking. */
	public static Hurt(index: number, damage: number): void
	/**
	 * What the latest rum on the unit of index `index` held back, handed to its hangover: none once
	 * handed, or with no rum noted.
	 */
	public static TakeHeld(index: number): number
}
