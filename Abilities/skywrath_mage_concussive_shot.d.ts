// AUTO-GENERATED - do not edit.
declare class skywrath_mage_concussive_shot extends Ability {
	/** The shot flies at the hero nearest its caster. */
	public get SeeksUnits(): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	/** The shot strikes every enemy within `slow_radius` of the unit it hits. */
	public get SplashRadius(): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/**
	 * Anywhere on the map with `launch_global`, which a talent gives; else `launch_radius` to the
	 * target's edge.
	 */
	public ReachOf(target: Unit): number
	/**
	 * The shot takes only a hero its side sees as the cast ends: the game sends it at the nearest
	 * enemy hero within `launch_radius` that is in sight and not invisible (the server's cast looks
	 * with `DOTA_UNIT_TARGET_FLAG_FOW_VISIBLE` and `DOTA_UNIT_TARGET_FLAG_NO_INVIS`), so one in the
	 * fog is never its target. Judged by what is seen now, on top of what any cast's effect needs
	 * (`Ability.CanHitAt`): a foe of the local player's while it is visible, a unit of ours while
	 * the other side sees it.
	 */
	public CanHitAt(target: Unit, time: number): boolean
	/**
	 * The unit a cast now sends the shot at; `undefined` with none in reach (`ReachOf`), the cast
	 * then failing. The server takes the nearest enemy hero its side sees, not invisible and no
	 * illusion, a spell immune or invulnerable one too; with no such hero, the nearest creep or
	 * courier the same way - Spirit Bear among them.
	 */
	public get ShotTarget(): Nullable<Unit>
}
