// AUTO-GENERATED - do not edit.
/**
 * Deploy Turrets: the turrets drop at the point after `drop_delay`, harming and throwing back every
 * enemy within `drop_aoe_radius` - and Tinker himself, farther than them
 * (`drop_knockback_distance_tinker`): a way out for him.
 */
declare class tinker_deploy_turrets extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseActivationDelayForLevel(level: number): number
	/**
	 * The turrets' missiles after the drop: `turrets_per_drop` turrets firing in turn each
	 * `missile_spawn_interval` for `turret_duration`, so a missile every share of the interval,
	 * `missile_damage` each at an enemy they pick (`TickChance`). The first comes two shares after
	 * the drop; the data does not give that delay.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/**
	 * Chance a missile goes at `target`, the turrets dropped by it: one of the enemy heroes and creeps
	 * within `missile_target_range` of them at random - surely the one alone there.
	 */
	public TickChance(target: Unit, _tick: number): number
	/** The drop by Tinker throws him back from it (`MovesTo`, `MotionOn`). */
	public get MovesCaster(): boolean
	/** The points all round Tinker, midway to the drop's edge: he stays in it till it comes down. */
	public MovesTo(caster: Unit): Nullable<readonly Vector3[]>
	/**
	 * The throw the turrets dropped at `toward` at the game time `landsAt` give Tinker: straight
	 * away from there, from where he is by then; none with him outside the drop.
	 */
	public MotionOn(target: Unit, _from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
}
