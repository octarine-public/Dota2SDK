// AUTO-GENERATED - do not edit.
/**
 * Static Charge: damage its bearer takes from an enemy, an attack or not, has a `static_chance`
 * chance once in `static_cooldown` seconds to strike the one who dealt it within
 * `static_primary_radius` and up to `static_strikes` other enemies of the bearer.
 */
declare class modifier_item_mjollnir_static extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/**
	 * Its lightning at `victim`, on its chance and so at the highest roll alone: for the victim's own
	 * damage on the bearer, and for that of the victim's side as one of the others it strikes.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}
