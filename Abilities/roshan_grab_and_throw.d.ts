// AUTO-GENERATED - do not edit.
/**
 * Roshan's Grab and Throw: he takes hold of a hero as the cast point ends, throws it `channel_time`
 * later, and the throw hurts it as it comes down, `knockback_duration` after. The bonus of one
 * grab after another (`damage_per_combo`), whose count the game does not send, is left out.
 */
interface roshan_grab_and_throw extends Ability {
	/** The grab lands as the cast point ends; the channel only holds the hero it took. */
	get ChannelLands(): boolean
	/** The hold comes with the grab, the damage as the throw ends. */
	get HoldsAtOnce(): boolean
	get AppliesUnitState(): bigint
	GetBaseActivationDelayForLevel(level: number): number
	GetBaseDamageForLevel(level: number): number
	/**
	 * `damage`, and `damage_growth_curr_hp_pct` percent of the health the hero has as it lands for
	 * each whole minute of the game's clock.
	 */
	GetRawDamage(target: Unit, context?: IDamageContext): number
}
