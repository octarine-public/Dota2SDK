// AUTO-GENERATED - do not edit.
declare class zuus_thundergods_wrath extends Ability implements INuke {
	/**
	 * Its mana (250 to 500, the most of Zeus's spells) buys one strike on every enemy hero,
	 * wherever they stand: in a fight at one target what it is for is the kill, not the opening.
	 */
	public get IsFinisher(): boolean
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(_level: number): number
	public get HitsEveryEnemy(): boolean
	/** The strike lands on every enemy hero the tick after the cast point, not with it. */
	public GetBaseActivationDelayForLevel(_level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetRawDamage(target: Unit, context?: IDamageContext): number
}
