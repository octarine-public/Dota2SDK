// AUTO-GENERATED - do not edit.
/**
 * Rolling Thunder: Pangolier rolls for `duration`, knocking up, hurting and stunning each unit he
 * touches, and again once `StrikesAgainIn` has passed.
 */
declare class pangolier_gyroshell extends Ability {
	public get AppliesUnitState(): bigint
	/** The stun is the target's, though the guard is Pangolier's own (`StatesOnCaster`). */
	public get HitUnitState(): bigint
	/** Rolling, Pangolier is immune to debuffs. */
	public get GuardUnitState(): bigint
	/** The immunity is Pangolier's own. */
	public get StatesOnCaster(): boolean
	/** He is immune as long as he rolls: `duration`. */
	public GuardDuration(_target: Unit): number
	/**
	 * Whether its owner rolls now, in Rolling Thunder or in the Shard's Rollup: disarmed, he rolls
	 * on the way he faces, and a walk order steers the roll.
	 * @example
	 * const steers = pangolier.GetAbilityByClass(pangolier_gyroshell)?.Rolls === true
	 */
	public get Rolls(): boolean
	/**
	 * Seconds until its owner's roll may strike `target` again: a unit it struck takes no second
	 * hit while `modifier_pangolier_gyroshell_timeout` lasts on it, `stun_duration` and
	 * `bounce_duration` together. 0 for one it may strike now.
	 * @example
	 * const hops = gyroshell.StrikesAgainIn(enemy) >= crash.ActivationDelay
	 */
	public StrikesAgainIn(target: Unit): number
	/** The roll touches within `HitRadius`; `AOERadius` is the area it looks over. */
	public get Radius(): number
	/** He is over a unit in his way until he has rolled past it. */
	public PassesFor(hull: number): number
	/** As far as he rolls in `duration`. */
	public get ChargeRange(): number
	/** A unit struck is let be for `bounce_duration` and `stun_duration`. */
	public get ChargeStrikesAgainAfter(): number
	/** The knock up holds the unit for `bounce_duration` before the stun does. */
	public GetAppliedDuration(target: Unit): number
	/** Not a unit struck lately, nor any while Shield Crash carries the roll over them. */
	public TargetsAt(target: Unit, time: number): boolean
	/** The ability's damage and `damage_pct` percent of Pangolier's average attack. */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/** Turn rate of the rolling shell: `turn_rate`, converted from degrees to radians. */
	public get TurnRate(): number
	/** Radius of the roll's hits around Pangolier, in units: `hit_radius`. */
	public get HitRadius(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/** As the roll begins a basic dispel goes on Pangolier. */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
}
