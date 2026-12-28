// AUTO-GENERATED - do not edit.
declare class hoodwink_sharpshooter extends Ability implements INuke {
	/** The share of the arrow's damage its shooter deals: `sharpshooter_damage_pct` for a decoy, else 1. */
	public get ShotShare(): number
	/** Notes that the arrow left with the power `power`, 0 to 1: what it deals as it flies. */
	public Released(power: number): void
	/**
	 * Whether the arrow shot along the way its shooter faces would reach `unit`: in its line and
	 * range, no other hero of the unit's side before it, for it stops at the first.
	 */
	public PointsAt(unit: Unit): boolean
	public get AbilityImmunityType(): SPELL_IMMUNITY_TYPES
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/**
	 * What the arrow deals: `max_damage` by the power it is charged to now, by that it left with while
	 * it flies, by `base_power` before it is aimed; a decoy's by `ShotShare`.
	 */
	public GetRawDamage(_target: Unit): number
	public get Range(): number
	public GetBaseActivationDelayForLevel(level: number): number
	/** The arrow alone warns of it: she lets it go when she likes, and nothing in her aim tells when. */
	public ThreatLead(distance: number, hull?: number): number
	/**
	 * The bolt breaks the hero it hits before its damage lands. The data does not say so; the
	 * tooltip does.
	 */
	public get Breaks(): boolean
	/**
	 * Seconds the bolt breaks and slows a unit: `max_slow_debuff_duration` by the share of the
	 * charge, as its damage (`modifier_hoodwink_sharpshooter_windup`); `base_power` of it before
	 * the charge.
	 */
	public get BreakDuration(): number
}
