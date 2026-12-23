// AUTO-GENERATED - do not edit.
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
	/** Turn rate of the rolling shell: `turn_rate`, converted from degrees to radians. */
	public get TurnRate(): number
	/** Radius of the roll's hits around Pangolier, in units: `hit_radius`. */
	public get HitRadius(): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
}
