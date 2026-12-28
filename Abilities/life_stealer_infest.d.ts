// AUTO-GENERATED - do not edit.
/**
 * Infest: Lifestealer goes into another unit and bursts out of it at Consume, or as an enemy hero's
 * `infest_duration_enemy` runs out, dealing `damage` within `radius`. Its reach is its values'
 * `AbilityCastRange`, as any ability's, with nothing on top. Inside, Lifestealer is invulnerable
 * and out of the game till he comes out by Consume, a guard with no end of its own (`EndedBy`):
 * an enemy's cast at him in its cast point breaks.
 */
declare class life_stealer_infest extends Ability {
	/** Health the creep Lifestealer is in, or came out of last, had when last seen alive. */
	public HostHealth: number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** None as he goes in: `damage` comes as he bursts out (`life_stealer_consume`). */
	public GetRawDamage(_target: Unit): number
	/** With Aghanim's Scepter, the attack on an enemy hero he makes as he goes in (`attack_rate_enemy`). */
	public GetDamage(target: Unit, context?: IDamageContext): number
	/**
	 * An enemy hero only while it may be infested a while (`infest_duration_enemy`, the Scepter's):
	 * without it the game turns the order down. Any other unit as the game's own filter has it.
	 */
	public CanTarget(unit: Unit): boolean
	/** Inside a unit Lifestealer is invulnerable and out of the game. */
	public get AppliesUnitState(): bigint
	/** The states are Lifestealer's own, not a hold of the unit he goes into. */
	public get StatesOnCaster(): boolean
	/**
	 * Cast for its states, it goes into the nearest unit in sight he may infest within its reach,
	 * no walk - no enemy hero, which throws him out as `infest_duration_enemy` runs out, not at
	 * Consume.
	 */
	public StatesTargetOf(caster: Unit): Nullable<Unit>
	/** Inside he stays till he comes out (`EndedBy`). */
	public GuardDuration(_target: Unit): number
	/** Consume brings him out. */
	public get EndedBy(): Nullable<Ability>
	/**
	 * The data calls its targets custom: a unit of either side, an enemy hero only as `CanTarget`
	 * lets.
	 */
	public TargetTeamOf(): DOTA_UNIT_TARGET_TEAM
	/** A hero or a creep. */
	public TargetTypeOf(): DOTA_UNIT_TARGET_TYPE
	/** The game refuses it on its caster. */
	public get MayAimAtCaster(): boolean
}
