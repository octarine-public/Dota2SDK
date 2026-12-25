// AUTO-GENERATED - do not edit.
/**
 * Ancestral Spirit: the spirit stands at the point it was cast at the moment the cast ends, a
 * circle there with no flight to wait for, whatever its `speed`.
 */
declare class elder_titan_ancestral_spirit extends Ability {
	/** Seconds between the spirit's looks for units to strike, the first one interval after it comes out. */
	public static readonly ThinkInterval = 0.1
	public GetBaseAOERadiusForLevel(level: number): number
	/** The spirit first strikes `ThinkInterval` seconds after it comes out. */
	public GetBaseActivationDelayForLevel(_level: number): number
	/** The spirit strikes the units it passes through within `radius`, once each. */
	public GetBaseDamageForLevel(level: number): number
}
