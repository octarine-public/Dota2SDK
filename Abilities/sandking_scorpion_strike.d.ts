// AUTO-GENERATED - do not edit.
declare class sandking_scorpion_strike extends Ability implements INuke {
	public IsNuke(): this is INuke
	/** The strike is an attack of Sand King's at each unit it hits. */
	public get StrikesAsAttack(): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/**
	 * `GetRawDamage` of a strike that hits with `percent` of Sand King's attack, as Burrowstrike's
	 * spines do: `attack_damage` comes whole, and in the middle only the bonus there is cut.
	 */
	public RawStrike(target: Unit, percent: number, context?: IDamageContext): number
	public GetDamage(target: Unit, context?: IDamageContext): number
}
