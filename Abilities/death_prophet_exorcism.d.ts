// AUTO-GENERATED - do not edit.
/**
 * Exorcism: `spirits` spirits, let out one each `ghost_spawn_rate`, fly at the units round Death
 * Prophet within `radius`, at the one she attacks first of all, and back to her after each strike.
 */
declare class death_prophet_exorcism extends Ability {
	/**
	 * Seconds a spirit takes to turn round between two strikes beside its flight there and back:
	 * not in the data, off 10 strikes a second of 26 spirits at a hero 300 away.
	 */
	public static readonly TurnTime = 1.45
	public get Speed(): number
	public GetBaseAOERadiusForLevel(level: number): number
	/**
	 * As an enemy's, the strikes of all its spirits on a unit staying within `radius` of her: each
	 * flies out half as far and back and turns round (`TurnTime`) between two of its own. Our own
	 * are counted off her modifier, as they come.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** How far a strike's roll at `strength` is from its `average_damage`. */
	public TickBonus(_target: Unit, strength?: ATTACK_DAMAGE_STRENGTH): number
	/** Chance a strike told for a unit comes: nearly sure, never quite. */
	public TickChance(_target: Unit, _tick: number): number
	/**
	 * Among how many units the spirits share their strikes with `target`: it takes them all while she
	 * attacks it, else each spirit flies at one of those within `radius` of her taken at random.
	 */
	public SharedBy(target: Unit): number
}
