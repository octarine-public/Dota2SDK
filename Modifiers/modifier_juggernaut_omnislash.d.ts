// AUTO-GENERATED - do not edit.
/**
 * Omnislash on Juggernaut, and Swift Slash with Aghanim's Scepter: an attack of his at a random enemy
 * hero or creep within `omni_slash_radius`, one each attack interval of his `attack_rate_multiplier`
 * times shorter, the first as it begins.
 */
declare class modifier_juggernaut_omnislash extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	/** Notes a hurt of the ability `inflictor` dealt by the unit of index `attacker`: a slash of his. */
	public static Slashed(attacker: number, inflictor: number): void
	/**
	 * The slashes to come at `victim` within reach: sure ones while no other unit is, else each may
	 * take him (`IncomingDamageEntry.MaxDamage`).
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public IsBuff(): this is IBuff
	public get IsPurgable(): boolean
}
