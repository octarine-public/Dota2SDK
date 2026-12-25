// AUTO-GENERATED - do not edit.
/** Moon Glaives: each attack Luna lands bounces on to a random enemy within `range` of its target. */
declare class modifier_luna_moon_glaive extends Modifier {
	/**
	 * What Luna's glaives bring `victim` beside her attacks at him: the first bounce of each at a unit
	 * near him, with `damage_reduction_percent` off, and those Lucent Beam fires with its talent.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	/**
	 * A glaive bouncing on at `target`: her attack with `damage_reduction_percent` off for each bounce
	 * so far. It flies from the unit hit last, so it goes on from the bounce that ended there; one
	 * from anywhere else is the first of its throw.
	 */
	public ThrownAttack(shot: TrackingProjectile, target: Unit, out: IThrownAttack): boolean
}
