// AUTO-GENERATED - do not edit.
declare class modifier_luna_moon_glaive_shield extends Modifier implements IBuff, IShield {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public readonly ShieldModifierName: string
	/** Notes a hurt of the ability `inflictor` dealt to `victim` by the unit `attacker`: a glaive's. */
	public static Struck(attacker: number, victim: number, inflictor: number): void
	public IsBuff(): this is IBuff
	public IsShield(): this is IShield
	/**
	 * The hits of the glaives round Luna on `victim` within their reach: a share of her attack
	 * (`rotating_glaives_collision_damage`) each time one passes, once a turn each, counted from the
	 * last one that hit him. Before the first, which of them is next to him is not known, so a hit
	 * may come any time within the wait for it.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
