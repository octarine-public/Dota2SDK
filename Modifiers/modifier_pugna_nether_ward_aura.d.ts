// AUTO-GENERATED - do not edit.
declare class modifier_pugna_nether_ward_aura extends Modifier {
	public readonly IsHidden = false
	public get ForceVisible(): boolean
	/**
	 * Nether Ward's strike at the bearer beginning a spell of `mana`: `base_damage` and
	 * `mana_multiplier` times the mana; none for a spell that spends none (Liquipedia).
	 */
	public SpentManaDamage(mana: number): number
	/** The ward's strike for the spell its bearer is in the cast point of, as the cast point ends. */
	public BlowsOnBearer(horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
