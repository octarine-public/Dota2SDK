// AUTO-GENERATED - do not edit.
/**
 * The Tormentor's Radiance: an aura that burns the heroes and creeps within `aura_radius`, its
 * damage split evenly among them.
 */
interface miniboss_radiance extends Ability {
	GetBaseAOERadiusForLevel(level: number): number
	/**
	 * `aura_damage` a second, and `aura_damage_per_upgrade` more for each whole
	 * `dota_tormentor_upgrade_rate` seconds of game time, over each `aura_interval`: magical, each
	 * unit's share of it by how many burn now. Turbo's own scale of it is not counted.
	 */
	DamageOverTime(out: DamageTicks, level: number): boolean
}
