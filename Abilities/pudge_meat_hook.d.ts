// AUTO-GENERATED - do not edit.
declare class pudge_meat_hook extends Ability implements INuke {
	/**
	 * How many hooks in a row have hit, as the server counts them; Pudge's animations show a hook
	 * streak from 1, larger at 2 and at 3.
	 */
	public readonly ConsecutiveHits: number
	public get ProjectileAttachment(): string
	public IsNuke(): this is INuke
	/**
	 * The hook stops at the first unit on its way, allied or not, and at a rune: it brings the rune
	 * back instead of the target behind it.
	 */
	public get CollisionFlags(): CollisionFlag
	public get CollisionTeam(): CollisionTeam
	/**
	 * The data names no flags of what the hook affects, but the game's hook does not affect
	 * ancient creeps: it neither takes one nor stops at it, and flies on through.
	 */
	public get TargetFlagsMask(): DOTA_UNIT_TARGET_FLAGS
	public GetBaseDamageForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/** The unit it catches is stunned while it is dragged to Pudge (`GetAppliedDuration`). */
	public get AppliesUnitState(): bigint
	/** Seconds the drag holds `target` from where it stands, hull to hull, status resistance or not. */
	public GetAppliedDuration(target: Unit): number
	public GetRawDamage(target: Unit): number
	/**
	 * With the Shard the hook deals `distance_to_damage` percent of the way it drags a unit too: a
	 * share each frame as it pulls it in at `hook_speed`, for the frames the drag to Pudge takes
	 * (`TickChance`).
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/**
	 * Whether the drag still pulls `target` the frame `tick` after the hit: a frame's way of it for
	 * each frame until it reaches Pudge, hull to hull, but the last.
	 */
	public TickChance(target: Unit, tick: number): number
}
