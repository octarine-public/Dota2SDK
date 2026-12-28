// AUTO-GENERATED - do not edit.
declare class void_spirit_resonant_pulse extends Ability implements INuke {
	/** Its ring spreads out of the caster at its `Speed`. */
	public get SpreadsFromCaster(): boolean
	/**
	 * The ring takes a unit 100 ahead of where `speed` puts it: one 170 away is hurt 0.07 s after
	 * the cast goes off.
	 */
	public get WaveLead(): number
	/** It takes those from where `speed` puts it out to its edge. */
	public get WaveDepth(): number
	public get MaxCharges(): number
	public get MaxChargeRestoreTime(): number
	public IsNuke(): this is INuke
	/** The ring runs `radius` out and takes the units its `WaveLead` ahead of it there too. */
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/**
	 * With the Scepter the ring silences the enemies it hits (`silence_duration_scepter`). With no
	 * owner (the class looked at before any unit carries it) it answers at its best.
	 */
	public get AppliesUnitState(): bigint
	/**
	 * Its barrier on Void Spirit takes `base_absorb_amount` of physical damage
	 * (INCOMING_PHYSICAL_DAMAGE_CONSTANT), of any with `is_all_barrier` (INCOMING_DAMAGE_CONSTANT).
	 * The `absorb_per_hero_hit` it gains for each hero the pulse hits is not weighed.
	 */
	public BarrierOn(_target: Unit): number
	public get BarrierType(): DAMAGE_TYPES
	/** Its barrier stands `buff_duration`. */
	public GuardDuration(_target: Unit): number
}
