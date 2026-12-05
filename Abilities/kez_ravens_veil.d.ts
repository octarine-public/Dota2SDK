// AUTO-GENERATED - do not edit.
/**
 * Raven's Veil: Kez bursts into smoke - a basic dispel on himself, then invisible and `bonus_ms`
 * faster for `buff_duration`; the enemy heroes the blast reaches within `blast_radius` are marked
 * and blinded. Cast at nothing, in the Sai stance.
 */
declare class kez_ravens_veil extends Ability {
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/** Kez is invisible once the cast ends (`fade_delay` 0), till he attacks or casts. */
	public get IsInvisibility(): boolean
	/** Its cast lays a basic dispel on Kez (`basic_dispel`): roots, silences and slows go. */
	public get DispelsCaster(): SPELL_DISPELLABLE_TYPES
}
