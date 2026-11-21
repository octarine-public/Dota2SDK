// AUTO-GENERATED - do not edit.
/**
 * A hit of the Jolt caster's on the hero carrying `modifier_nyx_assassin_jolt_damage_tracker`,
 * kept while Jolt may echo it.
 */
interface DamageTracker {
	/** Damage the hit dealt, as the game's `entity_hurt` event reports it. */
	readonly Damage: number
	/** Game time, in seconds, the hit stops counting: as it landed, plus the `EchoDuration`. */
	readonly LastDamageTime: number
	/** Whether game time has reached `LastDamageTime`: the hit counts no more. */
	get IsExpired(): boolean
}
declare class modifier_nyx_assassin_jolt_damage_tracker extends Modifier {
	/**
	 * Seconds a hit of its caster's on its parent counts for Jolt, `damage_echo_duration` at its
	 * level; at 0 no hit is kept.
	 */
	public EchoDuration: number
	/**
	 * Sum of the `BonusDamages` that still count when a Jolt cast at its parent now lands, after
	 * its cast delay (`Ability.GetCastDelay`). Summed again after each entity update; while the
	 * scripts lack its ability or caster, the hits are dropped and the sum is 0.
	 */
	public BonusTotalDamage: number
	/**
	 * The hits Jolt may still echo, oldest first: each damage its caster deals its parent, enemies
	 * and both real heroes, kept for `EchoDuration`. A Jolt hit drops the ones before it; expired
	 * ones go after each entity update.
	 */
	public readonly BonusDamages: DamageTracker[]
	public PostDataUpdate(): void
	public get IsPurgable(): boolean
}
