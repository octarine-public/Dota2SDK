// AUTO-GENERATED - do not edit.
declare class monkey_king_wukongs_command extends Ability {
	/** The soldiers hurt by their attacks alone. */
	public get StrikesAsAttack(): boolean
	/** Its outermost ring of soldiers: the second, or the third a talent adds. */
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseCastRangeForLevel(level: number): number
	/**
	 * As an enemy's, what a unit staying among its soldiers takes: a blow (`TickBonus`) each
	 * `attack_speed` till `duration` is over, one soldier's at the least, however many reach it. Our
	 * own count none.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
	/** A soldier's blow: an attack of Monkey King's. */
	public TickBonus(target: Unit): number
	public get CastRange(): number
}
