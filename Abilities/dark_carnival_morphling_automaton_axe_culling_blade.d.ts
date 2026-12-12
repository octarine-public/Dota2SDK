// AUTO-GENERATED - do not edit.
/**
 * The Morphling boss's Culling Blade, cast while he is morphed into Axe: the game marks a circle
 * of `cull_radius` round the spot `AbilityCastRange` ahead of him toward the closest hero, and
 * `cull_delay` after the marker shows the cull kills the units within it, whatever their health.
 * It reaches `PredictionSDK.Threats` as the circle the marker shows, landing as the marker's
 * delay runs out.
 */
declare class dark_carnival_morphling_automaton_axe_culling_blade extends Ability {
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseActivationDelayForLevel(level: number): number
	/** The kill: `target`'s health as the cull lands (`HealthOf`), unless it takes no damage. */
	public GetDamage(target: Unit, context?: IDamageContext): number
}
