// AUTO-GENERATED - do not edit.
/** Fling's flight on the unit thrown, which rides a projectile homing on the throw's target. */
declare class modifier_meepo_flung extends Modifier {
	public get IsPurgable(): boolean
	/**
	 * Fling's damage where a throw at a point comes down, on `victim` within its radius of that
	 * point. A throw at a unit is a threat of its projectile (`PredictionSDK.Threats`).
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}
