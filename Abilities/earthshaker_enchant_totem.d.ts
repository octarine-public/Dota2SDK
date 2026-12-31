// AUTO-GENERATED - do not edit.
declare class earthshaker_enchant_totem extends Ability implements INuke {
	/**
	 * Whether `modifier_earthshaker_enchant_totem` is on its owner, the empowered strike ready: its
	 * damage is then the owner's physical attack, otherwise Aftershock's magical blow. While he is
	 * in the air of the Scepter leap it is the blow of the Aftershock he lands with all the same.
	 */
	public HasModifier: boolean
	/**
	 * Length of the cleave the strike makes with Aghanim's Scepter, in units:
	 * `scepter_cleave_distance`; 0 without the Scepter.
	 */
	public get ScepterRadius(): number
	/** Aftershock's magical blow, but for the empowered attack, once that is stored. */
	public get DamageType(): DAMAGE_TYPES
	/** Aftershock's, the blow of its cast: the data names no type. */
	public DamageTypeOf(): DAMAGE_TYPES
	public get AOERadius(): number
	/** The attack range the totem adds to the strike it is on (`bonus_attack_range`, 100). */
	public get AttackRangeBonus(): number
	public IsNuke(): this is INuke
	public GetBaseCastRangeForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * The totem's strike at the roll `context` asks for, the lowest with none named; without it on, or
	 * as he jumps with it, the Aftershock's.
	 */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	public GetDamage(target: Unit, context?: IDamageContext): number
	public get AppliesUnitState(): bigint
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
	/** With Aghanim's Scepter he leaps to the point; read off the class, before any unit carries it, at its best. */
	public get MovesCaster(): boolean
	/** None for the Scepter's leap, which goes at once; cast at himself it keeps its cast point. */
	public CastPointAt(target: Unit | Vector3): number
	/** The Scepter's leap strikes as he lands, its time in the air later. */
	public ActivationDelayAt(target: Unit | Vector3): number
	/** The leap toward `toward`, `distance_scepter` at most, as long in the air however far it goes. */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
}
