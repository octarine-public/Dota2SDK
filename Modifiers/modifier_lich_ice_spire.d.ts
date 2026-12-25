// AUTO-GENERATED - do not edit.
/** Its parent's pips are `max_hero_attacks` of `lich_ice_spire`. */
declare class modifier_lich_ice_spire extends AttackCountModifier {
	public readonly IsHidden = false
	/**
	 * The Frost Blast the spire bursts into round it as the attacks on their way destroy it: its
	 * `aoe_damage`, within the blast's radius.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get ForceVisible(): boolean
	public get IsPurgable(): boolean
}
