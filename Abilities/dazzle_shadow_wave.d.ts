// AUTO-GENERATED - do not edit.
/**
 * Shadow Wave: cast at an ally, it heals Dazzle, that ally and the allies it arcs to
 * (`bounce_radius`), each hit dealing its damage to the enemies within `damage_radius` of it. With
 * Aghanim's Scepter it may be cast at an enemy as well (`TargetTeamMask`), hitting it at once.
 */
declare class dazzle_shadow_wave extends Ability implements IHealthRestore<Unit> {
	public get RestoresAlly(): boolean
	public get RestoresSelf(): boolean
	public get InstantRestore(): boolean
	/**
	 * Its allies, and with Aghanim's Scepter its enemies too: the server's target team turns to
	 * both with it.
	 */
	public get TargetTeamMask(): DOTA_UNIT_TARGET_TEAM
	public GetBaseDamageForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetHealthRestore(_target: Unit): number
	public IsHealthRestore(): this is IHealthRestore<Unit>
	/** The wave heals Dazzle whichever ally it is cast at, past its `max_targets`. */
	public get RestoresCaster(): boolean
	/**
	 * Dazzle's, `target`'s and what the allied heroes the wave runs on to lack: from each the
	 * nearest one within `bounce_radius` it has not healed yet, `max_targets` in all with `target`.
	 */
	public HealthRestoredBy(target: Unit): number
	/**
	 * Its `damage`, at the armor Weave leaves an enemy `target` (`WovenShare`); at the highest roll
	 * once for each unit the wave may heal within `damage_radius` of it (`BurstsOn`).
	 */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/**
	 * How many bursts of one wave may reach the enemy `target` where it stands: one from each unit
	 * of Dazzle's side within `damage_radius` of it, `max_targets` at the most, one from Dazzle
	 * himself there, and with the Scepter one of the wave striking it.
	 */
	public BurstsOn(target: Unit): number
	/** An enemy's wave reaches a unit only through a burst (`BurstsOn`) as the units stand. */
	public ReachesAt(target: Unit, time: number, pastBlock?: boolean): boolean
	/** The wave runs on from the unit it is cast at to its next ones at once. */
	public get JumpCount(): number
	/** Every unit it may heal stands within its cast range of the one it is cast at, or bursts as near. */
	public get JumpRadius(): number
	/** Its damage lands on the enemies round each unit it heals. */
	public get HitsAroundTarget(): boolean
}
