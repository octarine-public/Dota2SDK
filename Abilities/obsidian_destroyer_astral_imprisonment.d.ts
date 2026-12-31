// AUTO-GENERATED - do not edit.
declare class obsidian_destroyer_astral_imprisonment extends Ability implements INuke {
	/** The prison takes the unit out of the game: out of reach, doing nothing. */
	public get AppliesUnitState(): bigint
	/**
	 * An ally's prison, his own too, takes the unit out of the game as an enemy's does; with
	 * Aghanim's Shard it lets it walk: invulnerable, but in the game, so a Glimpse still takes it back.
	 */
	public get GuardUnitState(): bigint
	/** The prison takes the unit as the cast goes off, the implosion comes as it ends. */
	public get HoldsAtOnce(): boolean
	/** With Aghanim's Shard it implodes round the unit too: `damage_radius`, 0 without. */
	public GetBaseAOERadiusForLevel(level: number): number
	public get Beside(): IThreatAbility
	public IsNuke(): this is INuke
	/** The implosion's, as the prison ends (`GetBaseActivationDelayForLevel`). */
	public GetBaseDamageForLevel(level: number): number
	/** The prison implodes as it ends, `prison_duration` after it lands. */
	public GetBaseActivationDelayForLevel(level: number): number
}
