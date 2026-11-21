// AUTO-GENERATED - do not edit.
/**
 * The cross-cutting side of prediction: tuning, debugging and the threats every caster puts out. Everything about one unit or one
 * ability lives on that unit or ability.
 */
interface CPredictionSDK {
	/** The coefficients the prediction reads (`PredictionTuning`). */
	readonly Tuning: PredictionTuning
	/** The prediction's telemetry and snapshots (`PredictionDebug`); dropped as a game ends. */
	readonly Debug: PredictionDebug
	/** Every effect on its way, from any caster, to read; `unit.Threats` picks the ones reaching a unit. */
	readonly Threats: ThreatStore
	/**
	 * The unit states each modifier, and each ability through its modifiers, was seen to bring
	 * this session.
	 */
	readonly States: CStateCarriers
}
/**
 * The prediction's shared side: tuning, debugging, every threat on its way and the states
 * modifiers bring. A unit's own prediction is `Unit.Prediction`, an ability's `Ability.Prediction`.
 */
declare const PredictionSDK: CPredictionSDK
