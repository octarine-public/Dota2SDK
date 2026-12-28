// AUTO-GENERATED - do not edit.
/**
 * Solar Guardian: it pulses where she is to come down from the channel's start
 * (`modifier_dawnbreaker_solar_guardian_thinker`), then she lands there and stuns.
 */
declare class dawnbreaker_solar_guardian extends Ability {
	public get AppliesUnitState(): bigint
	/** The stun lands with her, after the channel and the flight. */
	public get HitStateLag(): number
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The pulses where she comes down, from the channel's start until she lands - its channel and
	 * air time (`GetMaxDurationForLevel`): `base_damage` each `pulse_interval`, the first at once,
	 * none as she lands; then `land_damage` as she lands. The Scepter's aura after the landing is
	 * not counted.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** The channel shows where she lands from its start: its sign tells of it, not her facing. */
	public get ChannelLands(): boolean
	/**
	 * How far from an allied hero, herself among them, she may come down: the game sets a point
	 * cast farther off this far from the nearest one, toward the point.
	 */
	public get MaxOffset(): number
	public get LandingOffset(): number
	/** She comes down where the cast lands, beside an allied hero (`LandingOffset`). */
	public get MovesCaster(): boolean
	/** The whole map: she lands beside an allied hero wherever it is (the data's cast range is 0). */
	public get CastRange(): number
	/** A strong dispel takes off its stun, which the data does not mark. */
	public DispellableOf(): SPELL_DISPELLABLE_TYPES
}
