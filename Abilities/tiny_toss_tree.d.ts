// AUTO-GENERATED - do not edit.
/** Tree Throw: Tiny's attack with `bonus_damage` on the unit the tree hits and all round it. */
declare class tiny_toss_tree extends Ability implements INuke {
	/** The tree strikes as an attack of Tiny's. */
	public get StrikesAsAttack(): boolean
	public get ProjectileAttachment(): string
	public IsNuke(): this is INuke
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseAOERadiusForLevel(level: number): number
	/** The attack strikes every enemy within `splash_radius` of the unit the tree hits as hard. */
	public get SplashRadius(): number
	/** A cast needs the tree in Tiny's hands. */
	public CanBeCasted(bonusMana?: number): boolean
	/**
	 * Tiny's attack at the roll asked for (`IDamageContext.Strength`), the lowest with none named, with
	 * `bonus_damage` in place of what the tree in his hands gives - once it has left them, he has only
	 * his own.
	 */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	public GetDamage(target: Unit, context?: IDamageContext): number
	public get CastRange(): number
}
