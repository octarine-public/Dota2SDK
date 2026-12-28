// AUTO-GENERATED - do not edit.
/**
 * Kez's Kazurai Katana. With the Shard it is cast at a unit as an attack, the impale: the first
 * swing deals no damage of its own and holds the target in place for `impale_duration`, Kez
 * stunned as long, and the second strike also deals at once part of the bleeding on the target
 * ({@link BurstOn}). Mana and cooldown are spent as the first swing lands. Each hit of the Katana
 * but that first swing leaves a bleed of `katana_bleed_attack_damage_pct` percent of the hit a
 * second for `katana_bleed_duration`, one stack a point of damage.
 */
declare class kez_kazurai_katana extends Ability {
	/** `lifesteal_pct` percent of what the impale's second strike deals, by the Shard; none for its bleeding. */
	public HealFromBlow(healed: Unit, target: Unit, damage: number): number
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
	public get AppliesUnitState(): bigint
	/** The impale's first swing alone comes with a gesture of its own. */
	public RidesSwing(gesture: Nullable<GameActivity>): boolean
	/**
	 * What the impale's second strike deals at once of the bleeding on `target`, before its armor:
	 * `bleed_as_rupture_pct` percent of the stacks on it, `max_stacks` at most, and the bleeding is
	 * left that much less. 0 on a target that does not bleed.
	 * @example
	 * const burst = katana.BurstOn(enemy)
	 */
	public BurstOn(target: Unit): number
}
