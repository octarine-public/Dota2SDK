// AUTO-GENERATED - do not edit.
/**
 * Solar Battery: its holder's Luminosity is cast at nothing for `mana_cost` every `cooldown`
 * seconds, its attacks for `duration` seconds after it empowered and `attack_speed` faster.
 */
declare class item_dark_carnival_relic_solar_battery extends Item {
	/** Mana a cast of the Luminosity costs, `mana_cost`. */
	public get LuminosityManaCost(): number
	/** Seconds the Luminosity cools down after a cast, `cooldown`. */
	public get LuminosityCooldown(): number
	/** Seconds a cast empowers its holder's attacks, `duration`. */
	public get EmpowerDuration(): number
	/** Attack speed its holder gains meanwhile, `attack_speed`. */
	public get BonusAttackSpeed(): number
}
